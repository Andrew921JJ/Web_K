import { useState } from 'react';
import { api } from '../api';
import { useNotification } from '../components/Notification';

export default function ContactsPage() {
  const { showNotification } = useNotification();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.sendContact(form);
      showNotification('Сообщение успешно отправлено!', 'success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      showNotification(err.message, 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>Наши <span className="gradient-text">контакты</span></h1>
          <p>Свяжитесь с нами любым удобным способом</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Контактная информация</h3>
              <ul className="contact-details">
                <li>📍 <strong>Адрес:</strong> г. Москва, ул. Ленина, д. 10, офис 501</li>
                <li>📞 <strong>Телефон:</strong> +7 (495) 123-45-67</li>
                <li>✉ <strong>Email:</strong> info@cybersafe.ru</li>
                <li>🕐 <strong>Режим работы:</strong> Пн-Пт 9:00-20:00, Сб 10:00-16:00</li>
              </ul>
              <h3>Как добраться</h3>
              <p>Метро "Ленина", выход к ТЦ "Центральный", 5 минут пешком. Бизнес-центр "Платинум", 5 этаж.</p>
            </div>
            <div className="contact-form">
              <h3>Написать нам</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Ваш Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Ваш телефон"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Ваше сообщение"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={sending}>
                  {sending ? 'Отправка...' : 'Отправить сообщение →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
