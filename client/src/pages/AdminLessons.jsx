import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNotification } from '../components/Notification';

export default function AdminLessons() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [lessons, setLessons] = useState([]);
  const [courseTitle, setCourseTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3001/api/courses/${courseId}`)
      .then(res => res.json())
      .then(data => setCourseTitle(data.course?.title || ''));

    fetch(`http://localhost:3001/api/admin/courses/${courseId}/lessons`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.json())
      .then(data => {
        setLessons(data.lessons || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [courseId]);

  const addLesson = () => {
    setLessons([...lessons, {
      id: null,
      title: '',
      content: '',
      order_number: lessons.length + 1,
      isNew: true
    }]);
  };

  const updateLesson = (index, field, value) => {
    const updated = [...lessons];
    updated[index][field] = value;
    setLessons(updated);
  };

  const saveLessons = async () => {
    const token = localStorage.getItem('token');
    
    for (const lesson of lessons) {
      if (lesson.id && !lesson.isNew) {
        await fetch(`http://localhost:3001/api/admin/lessons/${lesson.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            title: lesson.title,
            content: lesson.content,
            order_number: lesson.order_number
          })
        });
      } else if (lesson.title && lesson.content) {
        await fetch(`http://localhost:3001/api/admin/lessons`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            course_id: parseInt(courseId),
            title: lesson.title,
            content: lesson.content,
            order_number: lesson.order_number
          })
        });
      }
    }
    
    showNotification('Уроки сохранены', 'success');
    navigate('/admin/courses');
  };

  const deleteLesson = async (index, lessonId) => {
    if (lessonId) {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:3001/api/admin/lessons/${lessonId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
    }
    const updated = [...lessons];
    updated.splice(index, 1);
    updated.forEach((lesson, idx) => {
      lesson.order_number = idx + 1;
    });
    setLessons(updated);
  };

  if (loading) return <div className="container">Загрузка...</div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1>Уроки курса: <span className="gradient-text">{courseTitle}</span></h1>
        <button className="btn-primary" onClick={addLesson}>+ Добавить урок</button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button className="btn-outline" onClick={() => navigate('/admin/courses')} style={{ marginRight: '10px' }}>
          ← Назад к курсам
        </button>
        <button className="btn-primary" onClick={saveLessons}>
          💾 Сохранить все уроки
        </button>
      </div>

      {lessons.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', background: 'var(--card-bg)', borderRadius: '24px' }}>
          <p>Нет уроков. Нажмите «+ Добавить урок»</p>
        </div>
      ) : (
        lessons.map((lesson, idx) => (
          <div key={idx} style={{ background: 'var(--card-bg)', borderRadius: '16px', padding: '20px', marginBottom: '20px', border: '1px solid rgba(0,229,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3>Урок #{lesson.order_number}</h3>
              <button 
                className="btn-outline" 
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                onClick={() => deleteLesson(idx, lesson.id)}
              >
                🗑️ Удалить
              </button>
            </div>
            
            <div className="form-group">
              <label>Название урока</label>
              <input 
                type="text" 
                value={lesson.title || ''} 
                onChange={(e) => updateLesson(idx, 'title', e.target.value)}
                placeholder="Например: Введение в кибербезопасность"
                style={{ width: '100%', padding: '10px' }}
              />
            </div>
            
            <div className="form-group">
              <label>Содержание урока (можно использовать HTML)</label>
              <textarea 
                value={lesson.content || ''} 
                onChange={(e) => updateLesson(idx, 'content', e.target.value)}
                rows="10"
                placeholder="Текст урока..."
                style={{ width: '100%', padding: '10px', fontFamily: 'monospace' }}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
}