import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../components/Notification';

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullname: '', email: '', phone: '', password: '', confirmPassword: '', agree: false
  });
  const [loading, setLoading] = useState(false);
  const { register, user } = useAuth();
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  if (user) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handlePhoneInput = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length >= 1) {
      let formatted = '+7';
      if (value.length > 1) formatted += ' (' + value.slice(1, 4);
      if (value.length >= 5) formatted += ') ' + value.slice(4, 7);
      if (value.length >= 8) formatted += '-' + value.slice(7, 9);
      if (value.length >= 10) formatted += '-' + value.slice(9, 11);
      setForm(prev => ({ ...prev, phone: formatted }));
    } else {
      setForm(prev => ({ ...prev, phone: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      showNotification('Пароль должен быть не менее 6 символов', 'error');
      return;
    }
    if (form.password !== form.confirmPassword) {
      showNotification('Пароли не совпадают', 'error');
      return;
    }
    if (!form.agree) {
      showNotification('Подтвердите согласие на обработку данных', 'error');
      return;
    }

    setLoading(true);
    try {
      await register(form.fullname, form.email, form.phone, form.password);
      showNotification('Регистрация успешна! Добро пожаловать!', 'success');
      navigate('/dashboard');
    } catch (err) {
      showNotification(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container" style={{ maxWidth: '500px' }}>
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px', display: 'inline-block' }}>
              <span className="logo-bracket">[</span> CyberSafe <span className="logo-bracket">]</span>
            </div>
            <h1>Создание аккаунта</h1>
            <p>Зарегистрируйтесь, чтобы начать обучение</p>
          </div>

          <div className="auth-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Имя и фамилия *</label>
                <input type="text" name="fullname" value={form.fullname} onChange={handleChange} placeholder="Иванов Иван" required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="ivan@example.com" required />
              </div>
              <div className="form-group">
                <label>Телефон</label>
                <input type="tel" name="phone" value={form.phone} onChange={handlePhoneInput} placeholder="+7 (999) 123-45-67" />
              </div>
              <div className="form-group">
                <label>Пароль *</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Минимум 6 символов" required />
              </div>
              <div className="form-group">
                <label>Подтверждение пароля *</label>
                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Повторите пароль" required />
              </div>
              <div className="form-group">
                <label className="checkbox-group">
                  <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                  <span>Я согласен с условиями обработки данных</span>
                </label>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Регистрация...' : 'Зарегистрироваться →'}
              </button>
            </form>

            <hr />

            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#94a3b8' }}>
                Уже есть аккаунт? <Link to="/login" style={{ color: '#00e5ff', textDecoration: 'none' }}>Войти</Link>
              </p>
            </div>
          </div>

          <div className="auth-footer">
            <Link to="/" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem' }}>
              ← Вернуться на главную
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
