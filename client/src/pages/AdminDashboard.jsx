import { useState, useEffect } from 'react';
import { api } from '../api';
import { useNotification } from '../components/Notification';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    api.admin.getStats()
      .then(setData)
      .catch(err => showNotification(err.message, 'error'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{ padding: '60px', textAlign: 'center' }}><span className="gradient-text">Загрузка статистики...</span></div>;
  if (!data) return <div className="container" style={{ padding: '60px', textAlign: 'center' }}><span className="gradient-text">Ошибка загрузки данных. Попробуйте перезайти в аккаунт.</span></div>;

  const { stats, recentOrders } = data;

  const formatPrice = (price) => new Intl.NumberFormat('ru-RU').format(price) + ' ₽';

  return (
    <main>
      <div className="container" style={{ padding: '40px 24px' }}>
        <div className="section-header" style={{ textAlign: 'left', marginBottom: '32px' }}>
          <h1>Панель <span className="gradient-text">администратора</span></h1>
          <p>Обзор ключевых показателей проекта</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.usersCount}</div>
            <div style={{ color: 'var(--text-muted)' }}>Пользователей</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.coursesCount}</div>
            <div style={{ color: 'var(--text-muted)' }}>Курсов</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.ordersCount}</div>
            <div style={{ color: 'var(--text-muted)' }}>Заказов</div>
          </div>
          <div className="stat-card" style={{ borderColor: 'var(--primary)' }}>
            <div className="stat-number" style={{ fontSize: '2rem' }}>{formatPrice(stats.totalRevenue)}</div>
            <div style={{ color: 'var(--text-muted)' }}>Общая выручка</div>
          </div>
        </div>

        <div className="admin-menu-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <Link to="/admin/courses" className="btn-outline" style={{ textAlign: 'center', padding: '20px' }}>Управление курсами</Link>
          <Link to="/admin/orders" className="btn-outline" style={{ textAlign: 'center', padding: '20px' }}>Все заказы</Link>
          <Link to="/admin/messages" className="btn-outline" style={{ textAlign: 'center', padding: '20px' }}>Сообщения</Link>
        </div>

        <h2 style={{ marginBottom: '20px' }}>Последние заказы</h2>
        <div style={{ background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid rgba(0,229,255,0.1)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'rgba(0,229,255,0.05)', color: 'var(--primary)' }}>
              <tr>
                <th style={{ padding: '16px' }}>ID</th>
                <th style={{ padding: '16px' }}>Пользователь</th>
                <th style={{ padding: '16px' }}>Сумма</th>
                <th style={{ padding: '16px' }}>Дата</th>
                <th style={{ padding: '16px' }}>Статус</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} style={{ borderTop: '1px solid rgba(0,229,255,0.1)' }}>
                  <td style={{ padding: '16px' }}>#{order.id}</td>
                  <td style={{ padding: '16px' }}>{order.user_name}</td>
                  <td style={{ padding: '16px' }}>{formatPrice(order.total)}</td>
                  <td style={{ padding: '16px' }}>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ color: order.status === 'completed' ? '#10b981' : 'var(--primary)' }}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
