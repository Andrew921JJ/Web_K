// import { useState, useEffect } from 'react';
// import { api } from '../api';
// import { useNotification } from '../components/Notification';

// export default function AdminCourses() {
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editingCourse, setEditingCourse] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const { showNotification } = useNotification();

//   const [form, setForm] = useState({
//     title: '', description: '', duration: '', level: 'beginner', level_label: 'Начинающий',
//     hours: '', price: '', syllabus: '', skills: '', firewall_config: '', is_popular: false, badge_text: ''
//   });

//   const loadCourses = async () => {
//     try {
//       const data = await api.getCourses();
//       setCourses(data.courses);
//     } catch (err) {
//       showNotification(err.message, 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadCourses();
//   }, []);

//   const openModal = (course = null) => {
//     if (course) {
//       setEditingCourse(course);
//       setForm({
//         ...course,
//         syllabus: Array.isArray(course.syllabus) ? course.syllabus.join('\n') : '',
//         skills: Array.isArray(course.skills) ? course.skills.join('\n') : '',
//         is_popular: !!course.is_popular
//       });
//     } else {
//       setEditingCourse(null);
//       setForm({
//         title: '', description: '', duration: '', level: 'beginner', level_label: 'Начинающий',
//         hours: '', price: '', syllabus: '', skills: '', firewall_config: '', is_popular: false, badge_text: ''
//       });
//     }
//     setIsModalOpen(true);
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
//     const payload = {
//       ...form,
//       hours: parseInt(form.hours),
//       price: parseInt(form.price),
//       syllabus: form.syllabus.split('\n').filter(s => s.trim()),
//       skills: form.skills.split('\n').filter(s => s.trim()),
//     };

//     try {
//       if (editingCourse) {
//         await api.admin.updateCourse(editingCourse.id, payload);
//         showNotification('Курс обновлен', 'success');
//       } else {
//         await api.admin.createCourse(payload);
//         showNotification('Курс создан', 'success');
//       }
//       setIsModalOpen(false);
//       loadCourses();
//     } catch (err) {
//       showNotification(err.message, 'error');
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Вы уверены, что хотите удалить этот курс?')) return;
//     try {
//       await api.admin.deleteCourse(id);
//       showNotification('Курс удален', 'success');
//       loadCourses();
//     } catch (err) {
//       showNotification(err.message, 'error');
//     }
//   };

//   return (
//     <main>
//       <div className="container" style={{ padding: '40px 24px' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
//           <h1>Управление <span className="gradient-text">курсами</span></h1>
//           <button className="btn-primary" onClick={() => openModal()}>+ Добавить курс</button>
//         </div>

//         {loading ? (
//           <div style={{ textAlign: 'center' }}><span className="gradient-text">Загрузка...</span></div>
//         ) : (
//           <div className="admin-table-container" style={{ background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid rgba(0,229,255,0.1)', overflowX: 'auto' }}>
//             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
//               <thead style={{ background: 'rgba(0,229,255,0.05)', color: 'var(--primary)' }}>
//                 <tr>
//                   <th style={{ padding: '16px' }}>Название</th>
//                   <th style={{ padding: '16px' }}>Уровень</th>
//                   <th style={{ padding: '16px' }}>Цена</th>
//                   <th style={{ padding: '16px' }}>Действия</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {courses.map(course => (
//                   <tr key={course.id} style={{ borderTop: '1px solid rgba(0,229,255,0.1)' }}>
//                     <td style={{ padding: '16px' }}>{course.title}</td>
//                     <td style={{ padding: '16px' }}>{course.level_label}</td>
//                     <td style={{ padding: '16px' }}>{course.price} ₽</td>
//                     <td style={{ padding: '16px' }}>
//                       <button className="btn-outline" style={{ padding: '4px 12px', marginRight: '10px' }} onClick={() => openModal(course)}>Ред.</button>
//                       <button className="btn-outline" style={{ padding: '4px 12px', borderColor: 'var(--accent)', color: 'var(--accent)' }} onClick={() => handleDelete(course.id)}>Удал.</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {isModalOpen && (
//         <div className="modal" style={{ display: 'block' }}>
//           <div className="modal-content" style={{ maxWidth: '800px', margin: '2% auto' }}>
//             <div className="modal-header">
//               <h2>{editingCourse ? 'Редактировать курс' : 'Добавить новый курс'}</h2>
//               <span className="modal-close" onClick={() => setIsModalOpen(false)}>&times;</span>
//             </div>
//             <form onSubmit={handleSave}>
//               <div className="modal-body" style={{ maxHeight: '75vh' }}>
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
//                   <div className="form-group">
//                     <label>Название курса</label>
//                     <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
//                   </div>
//                   <div className="form-group">
//                     <label>Длительность</label>
//                     <input type="text" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} placeholder="4 недели" required />
//                   </div>
//                   <div className="form-group">
//                     <label>Уровень (slug)</label>
//                     <select value={form.level} onChange={e => setForm({...form, level: e.target.value})}>
//                       <option value="beginner">beginner</option>
//                       <option value="middle">middle</option>
//                       <option value="advanced">advanced</option>
//                     </select>
//                   </div>
//                   <div className="form-group">
//                     <label>Ярлык уровня</label>
//                     <input type="text" value={form.level_label} onChange={e => setForm({...form, level_label: e.target.value})} placeholder="Начинающий" required />
//                   </div>
//                   <div className="form-group">
//                     <label>Часов</label>
//                     <input type="number" value={form.hours} onChange={e => setForm({...form, hours: e.target.value})} required />
//                   </div>
//                   <div className="form-group">
//                     <label>Цена (₽)</label>
//                     <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label>Описание</label>
//                   <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
//                 </div>

//                 <div className="form-group">
//                   <label>Программа обучения (разделите переносом строки)</label>
//                   <textarea value={form.syllabus} onChange={e => setForm({...form, syllabus: e.target.value})} placeholder="Введение&#10;Основы сетей" required />
//                 </div>

//                 <div className="form-group">
//                   <label>Навыки (разделите переносом строки)</label>
//                   <textarea value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} placeholder="Python&#10;Nmap" required />
//                 </div>

//                 <div className="form-group">
//                   <label>Конфигурация фаервола (если есть)</label>
//                   <textarea value={form.firewall_config} onChange={e => setForm({...form, firewall_config: e.target.value})} style={{ fontFamily: 'monospace' }} />
//                 </div>

//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
//                   <div className="form-group">
//                     <label className="checkbox-group">
//                       <input type="checkbox" checked={form.is_popular} onChange={e => setForm({...form, is_popular: e.target.checked})} />
//                       <span>Популярный курс</span>
//                     </label>
//                   </div>
//                   <div className="form-group">
//                     <label>Текст бейджа (например, 🔥 Хит)</label>
//                     <input type="text" value={form.badge_text || ''} onChange={e => setForm({...form, badge_text: e.target.value})} />
//                   </div>
//                 </div>
//               </div>
//               <div className="modal-footer">
//                 <button type="button" className="modal-close-btn" onClick={() => setIsModalOpen(false)}>Отмена</button>
//                 <button type="submit" className="btn-primary">Сохранить</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useNotification } from '../components/Notification';

export default function AdminCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showNotification } = useNotification();

  const [form, setForm] = useState({
    title: '', description: '', duration: '', level: 'beginner', level_label: 'Начинающий',
    hours: '', price: '', syllabus: '', skills: '', firewall_config: '', is_popular: false, badge_text: ''
  });

  const loadCourses = async () => {
    try {
      const data = await api.getCourses();
      setCourses(data.courses);
    } catch (err) {
      showNotification(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const openModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setForm({
        ...course,
        syllabus: Array.isArray(course.syllabus) ? course.syllabus.join('\n') : '',
        skills: Array.isArray(course.skills) ? course.skills.join('\n') : '',
        is_popular: !!course.is_popular
      });
    } else {
      setEditingCourse(null);
      setForm({
        title: '', description: '', duration: '', level: 'beginner', level_label: 'Начинающий',
        hours: '', price: '', syllabus: '', skills: '', firewall_config: '', is_popular: false, badge_text: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      hours: parseInt(form.hours),
      price: parseInt(form.price),
      syllabus: form.syllabus.split('\n').filter(s => s.trim()),
      skills: form.skills.split('\n').filter(s => s.trim()),
    };

    try {
      if (editingCourse) {
        await api.admin.updateCourse(editingCourse.id, payload);
        showNotification('Курс обновлен', 'success');
      } else {
        await api.admin.createCourse(payload);
        showNotification('Курс создан', 'success');
      }
      setIsModalOpen(false);
      loadCourses();
    } catch (err) {
      showNotification(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот курс?')) return;
    try {
      await api.admin.deleteCourse(id);
      showNotification('Курс удален', 'success');
      loadCourses();
    } catch (err) {
      showNotification(err.message, 'error');
    }
  };

  return (
    <main>
      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1>Управление <span className="gradient-text">курсами</span></h1>
          <button className="btn-primary" onClick={() => openModal()}>+ Добавить курс</button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center' }}><span className="gradient-text">Загрузка...</span></div>
        ) : (
          <div className="admin-table-container" style={{ background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid rgba(0,229,255,0.1)', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(0,229,255,0.05)', color: 'var(--primary)' }}>
                <tr>
                  <th style={{ padding: '16px' }}>Название</th>
                  <th style={{ padding: '16px' }}>Уровень</th>
                  <th style={{ padding: '16px' }}>Цена</th>
                  <th style={{ padding: '16px' }}>Уроки</th>
                  <th style={{ padding: '16px' }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(course => (
                  <tr key={course.id} style={{ borderTop: '1px solid rgba(0,229,255,0.1)' }}>
                    <td style={{ padding: '16px' }}>{course.title}</td>
                    <td style={{ padding: '16px' }}>{course.level_label}</td>
                    <td style={{ padding: '16px' }}>{course.price} ₽</td>
                    <td style={{ padding: '16px' }}>
                      <button 
                        className="btn-outline" 
                        style={{ padding: '4px 12px', background: 'rgba(0,229,255,0.1)' }}
                        onClick={() => navigate(`/admin/courses/${course.id}/lessons`)}
                      >
                        📚 Уроки
                      </button>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <button className="btn-outline" style={{ padding: '4px 12px', marginRight: '10px' }} onClick={() => openModal(course)}>Ред.</button>
                      <button className="btn-outline" style={{ padding: '4px 12px', borderColor: 'var(--accent)', color: 'var(--accent)' }} onClick={() => handleDelete(course.id)}>Удал.</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content" style={{ maxWidth: '800px', margin: '2% auto' }}>
            <div className="modal-header">
              <h2>{editingCourse ? 'Редактировать курс' : 'Добавить новый курс'}</h2>
              <span className="modal-close" onClick={() => setIsModalOpen(false)}>&times;</span>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body" style={{ maxHeight: '75vh' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label>Название курса</label>
                    <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Длительность</label>
                    <input type="text" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} placeholder="4 недели" required />
                  </div>
                  <div className="form-group">
                    <label>Уровень (slug)</label>
                    <select value={form.level} onChange={e => setForm({...form, level: e.target.value})}>
                      <option value="beginner">beginner</option>
                      <option value="middle">middle</option>
                      <option value="advanced">advanced</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Ярлык уровня</label>
                    <input type="text" value={form.level_label} onChange={e => setForm({...form, level_label: e.target.value})} placeholder="Начинающий" required />
                  </div>
                  <div className="form-group">
                    <label>Часов</label>
                    <input type="number" value={form.hours} onChange={e => setForm({...form, hours: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Цена (₽)</label>
                    <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Описание</label>
                  <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
                </div>

                <div className="form-group">
                  <label>Программа обучения (разделите переносом строки)</label>
                  <textarea value={form.syllabus} onChange={e => setForm({...form, syllabus: e.target.value})} placeholder="Введение&#10;Основы сетей" required />
                </div>

                <div className="form-group">
                  <label>Навыки (разделите переносом строки)</label>
                  <textarea value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} placeholder="Python&#10;Nmap" required />
                </div>

                <div className="form-group">
                  <label>Конфигурация фаервола (если есть)</label>
                  <textarea value={form.firewall_config} onChange={e => setForm({...form, firewall_config: e.target.value})} style={{ fontFamily: 'monospace' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="checkbox-group">
                      <input type="checkbox" checked={form.is_popular} onChange={e => setForm({...form, is_popular: e.target.checked})} />
                      <span>Популярный курс</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label>Текст бейджа (например, 🔥 Хит)</label>
                    <input type="text" value={form.badge_text || ''} onChange={e => setForm({...form, badge_text: e.target.value})} />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="modal-close-btn" onClick={() => setIsModalOpen(false)}>Отмена</button>
                <button type="submit" className="btn-primary">Сохранить</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}