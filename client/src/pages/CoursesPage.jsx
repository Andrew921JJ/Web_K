import { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../components/Notification';
import CourseCard from '../components/CourseCard';
import CourseModal from '../components/CourseModal';

const FILTERS = [
  { value: 'all', label: 'Все курсы' },
  { value: 'beginner', label: 'Начинающий' },
  { value: 'middle', label: 'Средний' },
  { value: 'advanced', label: 'Продвинутый' },
];

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, refreshCart } = useAuth();
  const { showNotification } = useNotification();

  useEffect(() => {
    setLoading(true);
    api.getCourses(activeFilter)
      .then(data => setCourses(data.courses))
      .catch(err => showNotification(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [activeFilter]);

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
      <section className="page-header">
        <div className="container">
          <h1>Наши <span className="gradient-text">курсы</span></h1>
          <p>Выберите программу обучения и станьте экспертом в области кибербезопасности</p>
        </div>
      </section>

      <section className="filter-section">
        <div className="container">
          <div className="filters">
            {FILTERS.map(f => (
              <button
                key={f.value}
                className={`filter-btn${activeFilter === f.value ? ' active' : ''}`}
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="courses-page">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <span className="gradient-text" style={{ fontSize: '1.2rem' }}>Загрузка курсов...</span>
            </div>
          ) : (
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
          )}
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
