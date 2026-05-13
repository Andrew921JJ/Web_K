import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../components/Notification';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  if (user) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(email, password);
      showNotification(`Добро пожаловать, ${data.user.fullname}!`, 'success');
      navigate('/dashboard');
    } catch (err) {
      showNotification(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px', display: 'inline-block' }}>
              <span className="logo-bracket">[</span> CyberSafe <span className="logo-bracket">]</span>
            </div>
            <h1>Вход в аккаунт</h1>
            <p>Войдите, чтобы продолжить обучение</p>
          </div>

          <div className="auth-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ivan@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>Пароль</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ваш пароль"
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Вход...' : 'Войти →'}
              </button>
            </form>

            <hr />

            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#94a3b8' }}>
                Нет аккаунта? <Link to="/register" style={{ color: '#00e5ff', textDecoration: 'none' }}>Зарегистрироваться</Link>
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
