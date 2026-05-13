import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function CoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);

  // Безопасный парсинг JSON
  const safeParseJSON = (data) => {
  // Если данные пустые, null, undefined или не строка
  if (!data || typeof data !== 'string') {
    return [];
  }
  
  // Удаляем лишние пробелы
  const trimmed = data.trim();
  
  // Если строка пустая после обрезки
  if (trimmed === '') {
    return [];
  }
  
  // Если строка не начинается с [ или { — это не JSON
  if (!trimmed.startsWith('[') && !trimmed.startsWith('{')) {
    return [];
  }
  
  try {
    const parsed = JSON.parse(trimmed);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('JSON parse error for:', trimmed.substring(0, 100));
    return [];
  }
};

  // Загрузка курса
  useEffect(() => {
    fetch(`http://localhost:3001/api/courses/${id}`)
      .then(res => res.json())
      .then(data => {
        setCourse(data.course);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  // Загрузка уроков (если пользователь авторизован)
  useEffect(() => {
    if (user && course) {
      fetch(`http://localhost:3001/api/courses/${course.id}/lessons`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
        .then(res => res.json())
        .then(data => {
          if (data.hasAccess) {
            setHasAccess(true);
            setLessons(data.lessons || []);
          } else {
            setHasAccess(false);
            setLessons([]);
          }
        })
        .catch(err => console.error(err));
    }
  }, [user, course]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await fetch('http://localhost:3001/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ courseId: parseInt(id) })
      });

      if (res.ok) {
        alert('Курс добавлен в корзину');
      } else {
        const error = await res.json();
        alert(error.error || 'Ошибка');
      }
    } catch (err) {
      alert('Ошибка при добавлении в корзину');
    }
  };

  if (loading) return <div className="container">Загрузка...</div>;
  if (!course) return <div className="container">Курс не найден</div>;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const syllabus = safeParseJSON(course.syllabus);
  const skills = safeParseJSON(course.skills);

  return (
    <div className="container course-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Назад</button>
      
      <div className="course-header">
        <h1>{course.title}</h1>
        {course.badge_text && <span className="badge">{course.badge_text}</span>}
      </div>

      <div className="course-meta-grid">
        <span>⏱ {course.duration}</span>
        <span>📊 {course.level_label}</span>
        <span>🎓 {course.hours} часов</span>
      </div>

      <div className="course-description">
        <h2>О курсе</h2>
        <p>{course.description}</p>
      </div>

      {syllabus.length > 0 && (
        <div className="course-syllabus">
          <h2>Программа курса</h2>
          <ul>
            {syllabus.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {skills.length > 0 && (
        <div className="course-skills">
          <h2>Навыки после курса</h2>
          <ul>
            {skills.map((skill, idx) => (
              <li key={idx}>{skill}</li>
            ))}
          </ul>
        </div>
      )}

      {course.firewall_config && (
        <div className="course-firewall">
          <h2>Пример конфигурации фаервола</h2>
          <pre>{course.firewall_config}</pre>
        </div>
      )}

      {/* УРОКИ — ПОКАЗЫВАЕМ ТОЛЬКО ЕСЛИ ЕСТЬ ДОСТУП */}
      {hasAccess && Array.isArray(lessons) && lessons.length > 0 && (
        <div className="course-lessons">
            <h2>📚 Уроки курса</h2>
            {lessons.map((lesson, idx) => (
            <div key={lesson.id || idx} className="lesson-item">
                <h3>Урок {lesson.order_number || idx + 1}: {lesson.title || 'Без названия'}</h3>
                <p>{lesson.content || 'Нет содержания'}</p>
            </div>
            ))}
        </div>
        )}

      {/* СООБЩЕНИЕ ОБ ОТСУТСТВИИ ДОСТУПА */}
      {user && !hasAccess && (
        <div className="course-locked">
          ⚠️ Доступ к урокам откроется после оплаты курса. Добавьте курс в корзину и оформите заказ.
        </div>
      )}

      {!user && (
        <div className="course-locked">
          🔒 <a href="/login">Войдите</a> или <a href="/register">зарегистрируйтесь</a>, чтобы купить курс и получить доступ к урокам.
        </div>
      )}

      <div className="course-footer">
        <div className="price">{formatPrice(course.price)}</div>
        <button className="btn-course" onClick={handleAddToCart}>
          В корзину →
        </button>
      </div>
    </div>
  );
}