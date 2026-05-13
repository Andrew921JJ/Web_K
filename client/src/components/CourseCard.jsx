// export default function CourseCard({ course, onDetails, onAddToCart }) {
//   const formatPrice = (price) => {
//     return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
//   };

//   return (
//     <div
//       className={`course-card${course.is_popular ? ' popular' : ''}`}
//       onClick={() => onDetails(course)}
//     >
//       {course.badge_text && (
//         <div className="popular-badge">{course.badge_text}</div>
//       )}
//       <div className="course-icon">◈</div>
//       <h3>{course.title}</h3>
//       <p>{course.description}</p>
//       <div className="course-meta">
//         <span>⏱ {course.duration}</span>
//         <span>📊 {course.level_label}</span>
//         <span>🎓 {course.hours} часов</span>
//       </div>
//       <div className="course-price">{formatPrice(course.price)}</div>
//       <button
//         className="btn-course"
//         onClick={(e) => {
//           e.stopPropagation();
//           onAddToCart(course);
//         }}
//       >
//         В корзину →
//       </button>
//     </div>
//   );
// }


export default function CourseCard({ course, onAddToCart }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const handleCardClick = () => {
    window.location.href = `/courses/${course.id}`;
  };

  return (
    <div
      className={`course-card${course.is_popular ? ' popular' : ''}`}
      onClick={handleCardClick}
    >
      {course.badge_text && (
        <div className="popular-badge">{course.badge_text}</div>
      )}
      <div className="course-icon">◈</div>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <div className="course-meta">
        <span>⏱ {course.duration}</span>
        <span>📊 {course.level_label}</span>
        <span>🎓 {course.hours} часов</span>
      </div>
      <div className="course-price">{formatPrice(course.price)}</div>
      <button
        className="btn-course"
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(course);
        }}
      >
        В корзину →
      </button>
    </div>
  );
}