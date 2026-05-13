import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders()
      .then(data => setOrders(data.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const formatPrice = (price) => new Intl.NumberFormat('ru-RU').format(price) + ' ₽';

  const totalCourses = orders.reduce((sum, o) => sum + o.items.length, 0);
  const statusLabels = {
    pending: 'Ожидает оплаты',
    paid: 'Оплачен',
    active: 'Активен',
    completed: 'Завершён',
  };

  return (
    <main>
      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Welcome Card */}
        <div className="welcome-card">
          <h1>Добро пожаловать, <span className="gradient-text">{user?.fullname}</span>!</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Email: {user?.email}</p>
          <button
            onClick={logout}
            className="logout-btn"
            style={{ display: 'inline-block', marginTop: '20px' }}
          >
            Выйти из аккаунта →
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{totalCourses}</div>
            <div>Курсов куплено</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{orders.length}</div>
            <div>Заказов</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{orders.filter(o => o.status === 'active').length}</div>
            <div>Активных</div>
          </div>
        </div>

        {/* Orders */}
        <h2 style={{ marginBottom: '20px' }}>Мои заказы</h2>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <span className="gradient-text">Загрузка...</span>
          </div>
        ) : orders.length === 0 ? (
          <div className="stat-card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>У вас пока нет заказов</p>
            <Link to="/courses" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Перейти к курсам →
            </Link>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="course-progress" style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                <h3>Заказ #{order.id}</h3>
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{statusLabels[order.status] || order.status}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '12px' }}>
                {new Date(order.created_at).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              {order.items.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid rgba(0,229,255,0.1)' }}>
                  <div>
                    <strong>{item.title}</strong>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.duration} · {item.level_label} · {item.hours}ч</p>
                  </div>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{formatPrice(item.price)}</span>
                </div>
              ))}
              <div style={{ textAlign: 'right', paddingTop: '12px', borderTop: '2px solid rgba(0,229,255,0.2)' }}>
                <strong>Итого: </strong>
                <span style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 700 }}>{formatPrice(order.total)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
