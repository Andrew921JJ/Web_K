// import express from 'express';
// import cors from 'cors';
// import bcrypt from 'bcryptjs';
// import { query, queryOne, queryAll, initDatabase } from './db.js';
// import { generateToken, authMiddleware, adminMiddleware } from './middleware/auth.js';

// const app = express();
// const PORT = process.env.PORT || 3001;

// app.use(cors());
// app.use(express.json());

// app.post('/api/auth/register', async (req, res) => {
//   try {
//     const { fullname, email, phone, password } = req.body;

//     if (!fullname || !email || !password) {
//       return res.status(400).json({ error: 'Заполните все обязательные поля' });
//     }

//     if (password.length < 6) {
//       return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
//     }

//     const existing = await queryOne('SELECT id FROM users WHERE email = ?', [email]);
//     if (existing) {
//       return res.status(400).json({ error: 'Пользователь с таким email уже зарегистрирован' });
//     }

//     const password_hash = bcrypt.hashSync(password, 10);

//     const userCount = await queryOne('SELECT COUNT(*) as count FROM users');
//     const role = parseInt(userCount.count) === 0 ? 'admin' : 'user';

//     await query(
//       'INSERT INTO users (fullname, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)',
//       [fullname, email, phone || '', password_hash, role]
//     );

//     const user = await queryOne('SELECT id, fullname, email, phone, role, created_at FROM users WHERE email = ?', [email]);
//     const token = generateToken(user);

//     res.status(201).json({ user, token });
//   } catch (err) {
//     console.error('Register error:', err);
//     res.status(500).json({ error: 'Ошибка при регистрации' });
//   }
// });

// app.post('/api/auth/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ error: 'Заполните все поля' });
//     }

//     const user = await queryOne('SELECT * FROM users WHERE email = ? AND is_active = true', [email]);

//     if (!user || !bcrypt.compareSync(password, user.password_hash)) {
//       return res.status(401).json({ error: 'Неверный email или пароль' });
//     }

//     const { password_hash, is_active, ...safeUser } = user;
//     const token = generateToken(user);

//     res.json({ user: safeUser, token });
//   } catch (err) {
//     console.error('Login error:', err);
//     res.status(500).json({ error: 'Ошибка при входе' });
//   }
// });

// app.get('/api/auth/me', authMiddleware, async (req, res) => {
//   try {
//     const user = await queryOne('SELECT id, fullname, email, phone, role, created_at FROM users WHERE id = ?', [req.user.id]);

//     if (!user) {
//       return res.status(404).json({ error: 'Пользователь не найден' });
//     }

//     res.json({ user });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка сервера' });
//   }
// });

// app.get('/api/courses', async (req, res) => {
//   try {
//     const { level } = req.query;
//     let courses;

//     if (level && level !== 'all') {
//       courses = await queryAll('SELECT * FROM courses WHERE level = ? ORDER BY id', [level]);
//     } else {
//       courses = await queryAll('SELECT * FROM courses ORDER BY id');
//     }

//     res.json({ courses });
//   } catch (err) {
//     console.error('Courses error:', err);
//     res.status(500).json({ error: 'Ошибка загрузки курсов' });
//   }
// });

// app.get('/api/courses/:id', async (req, res) => {
//   try {
//     const course = await queryOne('SELECT * FROM courses WHERE id = ?', [req.params.id]);

//     if (!course) {
//       return res.status(404).json({ error: 'Курс не найден' });
//     }

//     res.json({ course });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка загрузки курса' });
//   }
// });

// app.get('/api/cart', authMiddleware, async (req, res) => {
//   try {
//     const items = await queryAll(`
//       SELECT ci.id, ci.course_id, ci.created_at, c.title, c.price, c.duration, c.level_label, c.hours
//       FROM cart_items ci
//       JOIN courses c ON ci.course_id = c.id
//       WHERE ci.user_id = ?
//       ORDER BY ci.created_at DESC
//     `, [req.user.id]);

//     const total = items.reduce((sum, item) => sum + item.price, 0);

//     res.json({ items, total });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка загрузки корзины' });
//   }
// });

// app.post('/api/cart', authMiddleware, async (req, res) => {
//   try {
//     const { courseId } = req.body;

//     if (!courseId) {
//       return res.status(400).json({ error: 'Укажите курс' });
//     }

//     const course = await queryOne('SELECT id FROM courses WHERE id = ?', [courseId]);
//     if (!course) {
//       return res.status(404).json({ error: 'Курс не найден' });
//     }

//     const existing = await queryOne('SELECT id FROM cart_items WHERE user_id = ? AND course_id = ?', [req.user.id, courseId]);
//     if (existing) {
//       return res.status(400).json({ error: 'Курс уже в корзине' });
//     }

//     await query('INSERT INTO cart_items (user_id, course_id) VALUES (?, ?)', [req.user.id, courseId]);

//     res.status(201).json({ message: 'Курс добавлен в корзину' });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка добавления в корзину' });
//   }
// });

// app.delete('/api/cart/:courseId', authMiddleware, async (req, res) => {
//   try {
//     await query('DELETE FROM cart_items WHERE user_id = ? AND course_id = ?', [req.user.id, req.params.courseId]);
//     res.json({ message: 'Курс удален из корзины' });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка удаления из корзины' });
//   }
// });

// app.post('/api/orders', authMiddleware, async (req, res) => {
//   try {
//     const cartItems = await queryAll(`
//       SELECT ci.course_id, c.price
//       FROM cart_items ci
//       JOIN courses c ON ci.course_id = c.id
//       WHERE ci.user_id = ?
//     `, [req.user.id]);

//     if (cartItems.length === 0) {
//       return res.status(400).json({ error: 'Корзина пуста' });
//     }

//     const total = cartItems.reduce((sum, item) => sum + item.price, 0);

//     const orderResult = await query(
//       'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)',
//       [req.user.id, total, 'active']
//     );

//     const orderId = orderResult.insertId;

//     for (const item of cartItems) {
//       await query(
//         'INSERT INTO order_items (order_id, course_id, price) VALUES (?, ?, ?)',
//         [orderId, item.course_id, item.price]
//       );
//     }

//     await query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);

//     res.status(201).json({ message: 'Заказ оформлен', orderId });
//   } catch (err) {
//     console.error('Order error:', err);
//     res.status(500).json({ error: 'Ошибка оформления заказа' });
//   }
// });

// app.get('/api/orders', authMiddleware, async (req, res) => {
//   try {
//     const orders = await queryAll('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);

//     const ordersWithItems = await Promise.all(orders.map(async order => {
//       const items = await queryAll(`
//         SELECT oi.*, c.title, c.duration, c.level_label, c.hours
//         FROM order_items oi
//         JOIN courses c ON oi.course_id = c.id
//         WHERE oi.order_id = ?
//       `, [order.id]);

//       return { ...order, items };
//     }));

//     res.json({ orders: ordersWithItems });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка загрузки заказов' });
//   }
// });

// app.post('/api/contact', async (req, res) => {
//   try {
//     const { name, email, phone, message } = req.body;

//     if (!name || !email || !message) {
//       return res.status(400).json({ error: 'Заполните все обязательные поля' });
//     }

//     await query('INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)', [name, email, phone || '', message]);

//     res.status(201).json({ message: 'Сообщение отправлено' });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка отправки сообщения' });
//   }
// });

// app.get('/api/admin/stats', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const usersCount = await queryOne('SELECT COUNT(*) as count FROM users');
//     const coursesCount = await queryOne('SELECT COUNT(*) as count FROM courses');
//     const ordersCount = await queryOne('SELECT COUNT(*) as count FROM orders');
//     const messagesCount = await queryOne('SELECT COUNT(*) as count FROM contact_messages');
//     const totalRevenue = await queryOne("SELECT SUM(total) as total FROM orders WHERE status != 'cancelled'");

//     const recentOrders = await queryAll(`
//       SELECT o.*, u.fullname as user_name
//       FROM orders o
//       JOIN users u ON o.user_id = u.id
//       ORDER BY o.created_at DESC
//       LIMIT 5
//     `);

//     res.json({
//       stats: { 
//         usersCount: parseInt(usersCount.count), 
//         coursesCount: parseInt(coursesCount.count), 
//         ordersCount: parseInt(ordersCount.count), 
//         messagesCount: parseInt(messagesCount.count), 
//         totalRevenue: parseInt(totalRevenue.total) || 0 
//       },
//       recentOrders
//     });
//   } catch (err) {
//     console.error('Admin Stats Error:', err);
//     res.status(500).json({ error: 'Ошибка получения статистики', details: err.message });
//   }
// });

// app.get('/api/admin/users', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const users = await queryAll('SELECT id, fullname, email, phone, role, created_at FROM users ORDER BY created_at DESC');
//     res.json({ users });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка получения пользователей' });
//   }
// });

// app.get('/api/admin/messages', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const messages = await queryAll('SELECT * FROM contact_messages ORDER BY created_at DESC');
//     res.json({ messages });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка получения сообщений' });
//   }
// });

// app.get('/api/admin/orders', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const orders = await queryAll(`
//       SELECT o.*, u.fullname as user_name, u.email as user_email
//       FROM orders o
//       JOIN users u ON o.user_id = u.id
//       ORDER BY o.created_at DESC
//     `);

//     const ordersWithItems = await Promise.all(orders.map(async order => {
//       const items = await queryAll(`
//         SELECT oi.*, c.title
//         FROM order_items oi
//         JOIN courses c ON oi.course_id = c.id
//         WHERE oi.order_id = ?
//       `, [order.id]);
//       return { ...order, items };
//     }));

//     res.json({ orders: ordersWithItems });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка получения заказов' });
//   }
// });

// app.patch('/api/admin/orders/:id', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const { status } = req.body;
//     await query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
//     res.json({ message: 'Статус заказа обновлен' });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка обновления заказа' });
//   }
// });

// app.post('/api/admin/courses', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const { title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text } = req.body;
    
//     const result = await query(`
//       INSERT INTO courses (title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `, [
//       title, description, duration, level, level_label, hours, price, 
//       JSON.stringify(syllabus || []), 
//       JSON.stringify(skills || []), 
//       firewall_config, 
//       is_popular ? true : false, 
//       badge_text
//     ]);

//     res.status(201).json({ message: 'Курс создан', id: result.insertId });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка создания курса' });
//   }
// });

// app.put('/api/admin/courses/:id', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     const { title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text } = req.body;
    
//     await query(`
//       UPDATE courses SET 
//         title = ?, description = ?, duration = ?, level = ?, level_label = ?, 
//         hours = ?, price = ?, syllabus = ?, skills = ?, firewall_config = ?, 
//         is_popular = ?, badge_text = ?
//       WHERE id = ?
//     `, [
//       title, description, duration, level, level_label, hours, price, 
//       JSON.stringify(syllabus || []), 
//       JSON.stringify(skills || []), 
//       firewall_config, 
//       is_popular ? true : false, 
//       badge_text,
//       req.params.id
//     ]);

//     res.json({ message: 'Курс обновлен' });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка обновления курса' });
//   }
// });

// app.delete('/api/admin/courses/:id', authMiddleware, adminMiddleware, async (req, res) => {
//   try {
//     await query('DELETE FROM courses WHERE id = ?', [req.params.id]);
//     res.json({ message: 'Курс удален' });
//   } catch (err) {
//     res.status(500).json({ error: 'Ошибка удаления курса' });
//   }
// });

// initDatabase().then(() => {
//   app.listen(PORT, () => {
//     console.log(`🚀 CyberSafe API сервер запущен на http://localhost:${PORT}`);
//   });
// }).catch(err => {
//   console.error('Failed to initialize database:', err);
//   process.exit(1);
// });
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { query, queryOne, queryAll, initDatabase } from './db.js';
import { generateToken, authMiddleware, adminMiddleware } from './middleware/auth.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ==================== АУТЕНТИФИКАЦИЯ ====================

app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullname, email, phone, password } = req.body;

    if (!fullname || !email || !password) {
      return res.status(400).json({ error: 'Заполните все обязательные поля' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
    }

    const existing = await queryOne('SELECT id FROM users WHERE email = ?', [email]);
    if (existing) {
      return res.status(400).json({ error: 'Пользователь с таким email уже зарегистрирован' });
    }

    const password_hash = bcrypt.hashSync(password, 10);

    const userCount = await queryOne('SELECT COUNT(*) as count FROM users');
    const role = parseInt(userCount.count) === 0 ? 'admin' : 'user';

    await query(
      'INSERT INTO users (fullname, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)',
      [fullname, email, phone || '', password_hash, role]
    );

    const user = await queryOne('SELECT id, fullname, email, phone, role, created_at FROM users WHERE email = ?', [email]);
    const token = generateToken(user);

    res.status(201).json({ user, token });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Ошибка при регистрации' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Заполните все поля' });
    }

    const user = await queryOne('SELECT * FROM users WHERE email = ? AND is_active = true', [email]);

    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const { password_hash, is_active, ...safeUser } = user;
    const token = generateToken(user);

    res.json({ user: safeUser, token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Ошибка при входе' });
  }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const user = await queryOne('SELECT id, fullname, email, phone, role, created_at FROM users WHERE id = ?', [req.user.id]);

    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// ==================== КУРСЫ ====================

app.get('/api/courses', async (req, res) => {
  try {
    const { level } = req.query;
    let courses;

    if (level && level !== 'all') {
      courses = await queryAll('SELECT * FROM courses WHERE level = ? ORDER BY id', [level]);
    } else {
      courses = await queryAll('SELECT * FROM courses ORDER BY id');
    }

    res.json({ courses });
  } catch (err) {
    console.error('Courses error:', err);
    res.status(500).json({ error: 'Ошибка загрузки курсов' });
  }
});

app.get('/api/courses/:id', async (req, res) => {
  try {
    const course = await queryOne('SELECT * FROM courses WHERE id = ?', [req.params.id]);

    if (!course) {
      return res.status(404).json({ error: 'Курс не найден' });
    }

    res.json({ course });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка загрузки курса' });
  }
});

// ==================== УРОКИ (ТОЛЬКО ПОСЛЕ ОПЛАТЫ) ====================

app.get('/api/courses/:id/lessons', authMiddleware, async (req, res) => {
  try {
    const courseId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // Админ имеет доступ ко всем курсам без оплаты
    if (userRole === 'admin') {
      const lessons = await queryAll(
        'SELECT id, title, content, order_number FROM lessons WHERE course_id = ? ORDER BY order_number',
        [courseId]
      );
      return res.json({ hasAccess: true, lessons });
    }

    // Проверяем, есть ли доступ к курсу у обычного пользователя
    const access = await queryOne(
      'SELECT * FROM user_course_access WHERE user_id = ? AND course_id = ?',
      [userId, courseId]
    );

    if (!access) {
      return res.status(403).json({ 
        error: 'Курс не оплачен. Доступ к урокам откроется после покупки.',
        hasAccess: false 
      });
    }

    const lessons = await queryAll(
      'SELECT id, title, content, order_number FROM lessons WHERE course_id = ? ORDER BY order_number',
      [courseId]
    );

    res.json({ hasAccess: true, lessons });
  } catch (err) {
    console.error('Lessons error:', err);
    res.status(500).json({ error: 'Ошибка загрузки уроков' });
  }
});
// ==================== КОРЗИНА ====================

app.get('/api/cart', authMiddleware, async (req, res) => {
  try {
    const items = await queryAll(`
      SELECT ci.id, ci.course_id, ci.created_at, c.title, c.price, c.duration, c.level_label, c.hours
      FROM cart_items ci
      JOIN courses c ON ci.course_id = c.id
      WHERE ci.user_id = ?
      ORDER BY ci.created_at DESC
    `, [req.user.id]);

    const total = items.reduce((sum, item) => sum + item.price, 0);

    res.json({ items, total });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка загрузки корзины' });
  }
});

app.post('/api/cart', authMiddleware, async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ error: 'Укажите курс' });
    }

    const course = await queryOne('SELECT id FROM courses WHERE id = ?', [courseId]);
    if (!course) {
      return res.status(404).json({ error: 'Курс не найден' });
    }

    const existing = await queryOne('SELECT id FROM cart_items WHERE user_id = ? AND course_id = ?', [req.user.id, courseId]);
    if (existing) {
      return res.status(400).json({ error: 'Курс уже в корзине' });
    }

    await query('INSERT INTO cart_items (user_id, course_id) VALUES (?, ?)', [req.user.id, courseId]);

    res.status(201).json({ message: 'Курс добавлен в корзину' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка добавления в корзину' });
  }
});

app.delete('/api/cart/:courseId', authMiddleware, async (req, res) => {
  try {
    await query('DELETE FROM cart_items WHERE user_id = ? AND course_id = ?', [req.user.id, req.params.courseId]);
    res.json({ message: 'Курс удален из корзины' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка удаления из корзины' });
  }
});

// ==================== ЗАКАЗЫ ====================

app.post('/api/orders', authMiddleware, async (req, res) => {
  try {
    const cartItems = await queryAll(`
      SELECT ci.course_id, c.price
      FROM cart_items ci
      JOIN courses c ON ci.course_id = c.id
      WHERE ci.user_id = ?
    `, [req.user.id]);

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Корзина пуста' });
    }

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    // Создаём заказ со статусом 'paid' (сразу оплачен)
    const orderResult = await query(
      'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)',
      [req.user.id, total, 'paid']
    );
    const orderId = orderResult.insertId;

    for (const item of cartItems) {
      await query(
        'INSERT INTO order_items (order_id, course_id, price) VALUES (?, ?, ?)',
        [orderId, item.course_id, item.price]
      );

      // ✅ ДАЁМ ДОСТУП К КУРСУ ПОСЛЕ ОПЛАТЫ
      await query(
        `INSERT INTO user_course_access (user_id, course_id)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE purchased_at = CURRENT_TIMESTAMP`,
        [req.user.id, item.course_id]
      );
    }

    await query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);

    res.status(201).json({ message: 'Заказ оформлен', orderId });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Ошибка оформления заказа' });
  }
});

app.get('/api/orders', authMiddleware, async (req, res) => {
  try {
    const orders = await queryAll('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);

    const ordersWithItems = await Promise.all(orders.map(async order => {
      const items = await queryAll(`
        SELECT oi.*, c.title, c.duration, c.level_label, c.hours
        FROM order_items oi
        JOIN courses c ON oi.course_id = c.id
        WHERE oi.order_id = ?
      `, [order.id]);

      return { ...order, items };
    }));

    res.json({ orders: ordersWithItems });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка загрузки заказов' });
  }
});

// ==================== КОНТАКТЫ ====================

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Заполните все обязательные поля' });
    }

    await query('INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)', [name, email, phone || '', message]);

    res.status(201).json({ message: 'Сообщение отправлено' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка отправки сообщения' });
  }
});

// 

// ==================== УПРАВЛЕНИЕ УРОКАМИ (АДМИН) ====================

// Получить уроки курса (для админа)
app.get('/api/admin/courses/:courseId/lessons', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const lessons = await queryAll(
      'SELECT id, title, content, order_number FROM lessons WHERE course_id = ? ORDER BY order_number',
      [req.params.courseId]
    );
    res.json({ lessons });
  } catch (err) {
    console.error('Admin lessons error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Создать урок
app.post('/api/admin/lessons', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { course_id, title, content, order_number } = req.body;
    const result = await query(
      'INSERT INTO lessons (course_id, title, content, order_number) VALUES (?, ?, ?, ?)',
      [course_id, title, content, order_number]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error('Create lesson error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Обновить урок
app.put('/api/admin/lessons/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, content, order_number } = req.body;
    await query(
      'UPDATE lessons SET title = ?, content = ?, order_number = ? WHERE id = ?',
      [title, content, order_number, req.params.id]
    );
    res.json({ message: 'Lesson updated' });
  } catch (err) {
    console.error('Update lesson error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Удалить урок
app.delete('/api/admin/lessons/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await query('DELETE FROM lessons WHERE id = ?', [req.params.id]);
    res.json({ message: 'Lesson deleted' });
  } catch (err) {
    console.error('Delete lesson error:', err);
    res.status(500).json({ error: err.message });
  }
});

// 
// ==================== АДМИН ПАНЕЛЬ ====================

app.get('/api/admin/stats', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const usersCount = await queryOne('SELECT COUNT(*) as count FROM users');
    const coursesCount = await queryOne('SELECT COUNT(*) as count FROM courses');
    const ordersCount = await queryOne('SELECT COUNT(*) as count FROM orders');
    const messagesCount = await queryOne('SELECT COUNT(*) as count FROM contact_messages');
    const totalRevenue = await queryOne("SELECT SUM(total) as total FROM orders WHERE status != 'cancelled'");

    const recentOrders = await queryAll(`
      SELECT o.*, u.fullname as user_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT 5
    `);

    res.json({
      stats: { 
        usersCount: parseInt(usersCount.count), 
        coursesCount: parseInt(coursesCount.count), 
        ordersCount: parseInt(ordersCount.count), 
        messagesCount: parseInt(messagesCount.count), 
        totalRevenue: parseInt(totalRevenue.total) || 0 
      },
      recentOrders
    });
  } catch (err) {
    console.error('Admin Stats Error:', err);
    res.status(500).json({ error: 'Ошибка получения статистики', details: err.message });
  }
});

app.get('/api/admin/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const users = await queryAll('SELECT id, fullname, email, phone, role, created_at FROM users ORDER BY created_at DESC');
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка получения пользователей' });
  }
});

app.get('/api/admin/messages', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const messages = await queryAll('SELECT * FROM contact_messages ORDER BY created_at DESC');
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка получения сообщений' });
  }
});

app.get('/api/admin/orders', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const orders = await queryAll(`
      SELECT o.*, u.fullname as user_name, u.email as user_email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `);

    const ordersWithItems = await Promise.all(orders.map(async order => {
      const items = await queryAll(`
        SELECT oi.*, c.title
        FROM order_items oi
        JOIN courses c ON oi.course_id = c.id
        WHERE oi.order_id = ?
      `, [order.id]);
      return { ...order, items };
    }));

    res.json({ orders: ordersWithItems });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка получения заказов' });
  }
});

app.patch('/api/admin/orders/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    await query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Статус заказа обновлен' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка обновления заказа' });
  }
});

app.post('/api/admin/courses', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text } = req.body;
    
    const result = await query(`
      INSERT INTO courses (title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      title, description, duration, level, level_label, hours, price, 
      JSON.stringify(syllabus || []), 
      JSON.stringify(skills || []), 
      firewall_config, 
      is_popular ? true : false, 
      badge_text
    ]);

    res.status(201).json({ message: 'Курс создан', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка создания курса' });
  }
});

app.put('/api/admin/courses/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text } = req.body;
    
    await query(`
      UPDATE courses SET 
        title = ?, description = ?, duration = ?, level = ?, level_label = ?, 
        hours = ?, price = ?, syllabus = ?, skills = ?, firewall_config = ?, 
        is_popular = ?, badge_text = ?
      WHERE id = ?
    `, [
      title, description, duration, level, level_label, hours, price, 
      JSON.stringify(syllabus || []), 
      JSON.stringify(skills || []), 
      firewall_config, 
      is_popular ? true : false, 
      badge_text,
      req.params.id
    ]);

    res.json({ message: 'Курс обновлен' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка обновления курса' });
  }
});

app.delete('/api/admin/courses/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await query('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Курс удален' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка удаления курса' });
  }
});

// ==================== ЗАПУСК СЕРВЕРА ====================

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 CyberSafe API сервер запущен на http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});