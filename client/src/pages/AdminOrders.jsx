import { useState, useEffect } from 'react';
import { api } from '../api';
import { useNotification } from '../components/Notification';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  const loadOrders = async () => {
    try {
      const data = await api.admin.getOrders();
      setOrders(data.orders);
    } catch (err) {
      showNotification(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.admin.updateOrderStatus(id, newStatus);
      showNotification('Статус заказа обновлен', 'success');
      loadOrders();
    } catch (err) {
      showNotification(err.message, 'error');
    }
  };

  const formatPrice = (price) => new Intl.NumberFormat('ru-RU').format(price) + ' ₽';

  return (
    <main>
      <div className="container" style={{ padding: '40px 24px' }}>
        <h1 style={{ marginBottom: '32px' }}>Все <span className="gradient-text">заказы</span></h1>

        {loading ? (
          <div style={{ textAlign: 'center' }}><span className="gradient-text">Загрузка заказов...</span></div>
        ) : (
          <div style={{ background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid rgba(0,229,255,0.1)', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(0,229,255,0.05)', color: 'var(--primary)' }}>
                <tr>
                  <th style={{ padding: '16px' }}>ID</th>
                  <th style={{ padding: '16px' }}>Пользователь</th>
                  <th style={{ padding: '16px' }}>Курсы</th>
                  <th style={{ padding: '16px' }}>Сумма</th>
                  <th style={{ padding: '16px' }}>Статус</th>
                  <th style={{ padding: '16px' }}>Действие</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} style={{ borderTop: '1px solid rgba(0,229,255,0.1)' }}>
                    <td style={{ padding: '16px' }}>#{order.id}</td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: 600 }}>{order.user_name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.user_email}</div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      {order.items.map(item => (
                        <div key={item.id} style={{ fontSize: '0.85rem' }}>• {item.title}</div>
                      ))}
                    </td>
                    <td style={{ padding: '16px', fontWeight: 700, color: 'var(--primary)' }}>{formatPrice(order.total)}</td>
                    <td style={{ padding: '16px' }}>
                      <select 
                        value={order.status} 
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        style={{ 
                          background: 'rgba(10, 12, 18, 0.8)', 
                          color: '#eef2ff', 
                          border: '1px solid rgba(0, 229, 255, 0.3)',
                          padding: '4px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        <option value="pending">Ожидает</option>
                        <option value="paid">Оплачен</option>
                        <option value="active">Активен</option>
                        <option value="completed">Завершен</option>
                        <option value="cancelled">Отменен</option>
                      </select>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(order.created_at).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
