import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../api';
import CourseCard from '../components/CourseCard';
import CourseModal from '../components/CourseModal';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../components/Notification';

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const { user, refreshCart } = useAuth();
  const { showNotification } = useNotification();

  useEffect(() => {
    api.getCourses().then(data => {
      // Show first 3 courses as "popular"
      setCourses(data.courses.filter(c => c.is_popular || c.level === 'middle').slice(0, 3));
    }).catch(() => {});
  }, []);

  const handleAddToCart = async (course) => {
    if (!user) {
      showNotification('Войдите в аккаунт для добавления в корзину', 'info');
      return;
    }
    try {
      await api.addToCart(course.id);
      showNotification(`Курс "${course.title}" добавлен в корзину`, 'success');
      await refreshCart();
    } catch (err) {
      showNotification(err.message, 'error');
    }
  };

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">#</span> Онлайн-образование
            </div>
            <h1>Стань экспертом <br /> в <span className="gradient-text">кибербезопасности</span></h1>
            <p>Практические курсы от белых хакеров. Реальные кейсы, защита сетей, этичный хакинг и аудит безопасности.</p>
            <div className="hero-buttons">
              <Link to="/courses" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
                Начать обучение →
              </Link>
              <Link to="/courses" className="btn-ghost" style={{ textDecoration: 'none', display: 'inline-block' }}>
                Смотреть программу
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">2,500+</span>
                <span className="stat-label">Выпускников</span>
              </div>
              <div className="stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Трудоустройство</span>
              </div>
              <div className="stat">
                <span className="stat-number">12</span>
                <span className="stat-label">Экспертов</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="cyber-shield">
              <div className="shield-symbol">◈</div>
              <div className="shield-text">INFOSEC</div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="courses">
        <div className="container">
          <div className="section-header">
            <h2>Популярные <span className="gradient-text">программы</span></h2>
            <p>Выберите направление, которое соответствует вашим целям</p>
          </div>
          <div className="courses-grid">
            {courses.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                onDetails={setSelectedCourse}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Почему выбирают <span className="gradient-text">CyberSafe</span></h2>
            <p>Мы создали среду для реального погружения в Infosec</p>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Практика 70%</h3>
              <p>Лаборатории с реальными кейсами, виртуальные стенды для отработки атак и защиты.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Сертификаты</h3>
              <p>Государственного образца и международные партнерские сертификаты.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Карьерный центр</h3>
              <p>Помощь в трудоустройстве, стажировки в крупных компаниях.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Актуальные знания</h3>
              <p>Программа обновляется каждые 3 месяца под новые угрозы.</p>
            </div>
          </div>
        </div>
      </section>

      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </main>
  );
}
