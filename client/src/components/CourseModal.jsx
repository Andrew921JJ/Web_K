export default function CourseModal({ course, onClose, onAddToCart }) {
  if (!course) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  return (
    <div className="modal" style={{ display: 'block' }} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{course.title}</h2>
          <span className="modal-close" onClick={onClose}>&times;</span>
        </div>
        <div className="modal-body">
          <p>
            <strong>⏱ Длительность:</strong> {course.duration} | 
            <strong> 📊 Уровень:</strong> {course.level_label} | 
            <strong> 🎓 Часов:</strong> {course.hours}
          </p>
          <p><strong>💰 Стоимость:</strong> {formatPrice(course.price)}</p>

          <h3>📖 О курсе</h3>
          <p>{course.description}</p>

          <h3>📚 Программа обучения</h3>
          <ul>
            {course.syllabus.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>🎯 Навыки, которые вы получите</h3>
          <ul>
            {course.skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>

          {course.firewall_config && (
            <>
              <h3>🛡️ Настройки фаервола</h3>
              <div className="code-block">
                {course.firewall_config.split('\n').map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn-primary" onClick={() => onAddToCart(course)}>
            Записаться на курс
          </button>
          <button className="modal-close-btn" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
