import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <div className="logo footer-logo">
            <span className="logo-bracket">[</span> CyberSafe <span className="logo-bracket">]</span>
          </div>
          <p>Обучение информационной безопасности с 2020 года. Готовим специалистов для защиты цифрового мира.</p>
        </div>
        <div className="footer-col">
          <h4>Навигация</h4>
          <ul>
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/courses">Курсы</Link></li>
            <li><Link to="/features">Преимущества</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Контакты</h4>
          <ul>
            <li>✉ info@cybersafe.ru</li>
            <li>📞 +7 (495) 123-45-67</li>
            <li>📍 Москва, ул. Ленина, 10</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Режим работы</h4>
          <ul>
            <li>Пн-Пт: 9:00 - 20:00</li>
            <li>Сб: 10:00 - 16:00</li>
            <li>Вс: выходной</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 CyberSafe. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
