import { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from './Notification';

export default function CartModal({ onClose }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const { refreshCart } = useAuth();
  const { showNotification } = useNotification();

  const loadCart = async () => {
    try {
      const data = await api.getCart();
      setItems(data.items);
      setTotal(data.total);
    } catch (err) {
      showNotification(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (courseId) => {
    try {
      await api.removeFromCart(courseId);
      showNotification('Курс удален из корзины', 'success');
      await loadCart();
      await refreshCart();
    } catch (err) {
      showNotification(err.message, 'error');
    }
  };

  const handleCheckout = async () => {
    try {
      await api.createOrder();
      showNotification('Заказ оформлен! Перейдите в личный кабинет.', 'success');
      await refreshCart();
      onClose();
    } catch (err) {
      showNotification(err.message, 'error');
    }
  };

  const formatPrice = (price) => new Intl.NumberFormat('ru-RU').format(price) + ' ₽';

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🛒 Моя корзина</h2>
          <span className="modal-close" onClick={onClose}>&times;</span>
        </div>
        <div className="modal-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {loading ? (
            <div className="empty-cart">Загрузка...</div>
          ) : items.length === 0 ? (
            <div className="empty-cart">
              <p>Корзина пуста</p>
              <p style={{ marginTop: '10px', fontSize: '0.85rem' }}>
                Добавьте курсы из каталога
              </p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div key={item.course_id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p>{item.duration} · {item.level_label} · {item.hours} ч</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="cart-item-price">{formatPrice(item.price)}</span>
                    <button className="cart-item-remove" onClick={() => handleRemove(item.course_id)}>
                      ✕
                    </button>
                  </div>
                </div>
              ))}
              <div className="cart-total">
                Итого: <span>{formatPrice(total)}</span>
              </div>
              <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }} onClick={handleCheckout}>
                Оформить заказ →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
