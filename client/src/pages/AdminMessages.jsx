import { useState, useEffect } from 'react';
import { api } from '../api';
import { useNotification } from '../components/Notification';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    api.admin.getMessages()
      .then(data => setMessages(data.messages))
      .catch(err => showNotification(err.message, 'error'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <div className="container" style={{ padding: '40px 24px' }}>
        <h1 style={{ marginBottom: '32px' }}>Сообщения <span className="gradient-text">пользователей</span></h1>

        {loading ? (
          <div style={{ textAlign: 'center' }}><span className="gradient-text">Загрузка сообщений...</span></div>
        ) : messages.length === 0 ? (
          <div className="stat-card" style={{ textAlign: 'center', padding: '60px' }}>
            <p style={{ color: 'var(--text-muted)' }}>Сообщений пока нет</p>
          </div>
        ) : (
          <div className="admin-messages-list" style={{ display: 'grid', gap: '20px' }}>
            {messages.map(msg => (
              <div key={msg.id} style={{ background: 'var(--card-bg)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(0,229,255,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(0,229,255,0.1)', paddingBottom: '12px' }}>
                  <div>
                    <h3 style={{ color: 'var(--primary)' }}>{msg.name}</h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      ✉ {msg.email} {msg.phone && ` | 📞 ${msg.phone}`}
                    </div>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {new Date(msg.created_at).toLocaleString()}
                  </div>
                </div>
                <p style={{ lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
