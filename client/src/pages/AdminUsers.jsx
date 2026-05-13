import { useState, useEffect } from 'react';
import { api } from '../api';
import { useNotification } from '../components/Notification';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    api.admin.getUsers()
      .then(data => setUsers(data.users))
      .catch(err => showNotification(err.message, 'error'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <div className="container" style={{ padding: '40px 24px' }}>
        <h1 style={{ marginBottom: '32px' }}>Управление <span className="gradient-text">пользователями</span></h1>

        {loading ? (
          <div style={{ textAlign: 'center' }}><span className="gradient-text">Загрузка пользователей...</span></div>
        ) : (
          <div style={{ background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid rgba(0,229,255,0.1)', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(0,229,255,0.05)', color: 'var(--primary)' }}>
                <tr>
                  <th style={{ padding: '16px' }}>Имя</th>
                  <th style={{ padding: '16px' }}>Email</th>
                  <th style={{ padding: '16px' }}>Телефон</th>
                  <th style={{ padding: '16px' }}>Роль</th>
                  <th style={{ padding: '16px' }}>Дата регистрации</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} style={{ borderTop: '1px solid rgba(0,229,255,0.1)' }}>
                    <td style={{ padding: '16px' }}>{user.fullname}</td>
                    <td style={{ padding: '16px' }}>{user.email}</td>
                    <td style={{ padding: '16px' }}>{user.phone || '—'}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ 
                        color: user.role === 'admin' ? 'var(--accent)' : 'var(--primary)',
                        fontWeight: user.role === 'admin' ? 700 : 400
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      {new Date(user.created_at).toLocaleDateString()}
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
