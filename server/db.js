// import mysql from 'mysql2/promise';
// import dotenv from 'dotenv';

// dotenv.config();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST || 'localhost',
//   port: process.env.DB_PORT || 3306,
//   database: process.env.DB_NAME || 'cybersafe',
//   user: process.env.DB_USER || 'root',
//   password: process.env.DB_PASSWORD || '',
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// pool.getConnection()
//   .then(connection => {
//     console.log('✅ Connected to MySQL database');
//     connection.release();
//   })
//   .catch(err => {
//     console.error('❌ MySQL connection error:', err);
//     process.exit(-1);
//   });

// export const query = async (text, params = []) => {
//   try {
//     const [rows] = await pool.execute(text, params);
//     return rows;
//   } catch (error) {
//     console.error('Query error:', error);
//     throw error;
//   }
// };

// export const queryOne = async (text, params = []) => {
//   const rows = await query(text, params);
//   return rows[0] || null;
// };

// export const queryAll = async (text, params = []) => {
//   return await query(text, params);
// };

// export const initDatabase = async () => {
//   try {
//     console.log('🔄 Initializing database schema...');
    
//     await query(`
//       CREATE TABLE IF NOT EXISTS users (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         fullname VARCHAR(255) NOT NULL,
//         email VARCHAR(255) NOT NULL UNIQUE,
//         phone VARCHAR(50) DEFAULT '',
//         password_hash VARCHAR(255) NOT NULL,
//         role ENUM('user', 'admin') DEFAULT 'user',
//         is_active BOOLEAN DEFAULT true,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//         INDEX idx_users_email (email)
//       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
//     `);

//     await query(`
//       CREATE TABLE IF NOT EXISTS courses (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         title VARCHAR(255) NOT NULL,
//         description TEXT NOT NULL,
//         duration VARCHAR(100) NOT NULL,
//         level ENUM('beginner', 'middle', 'advanced') NOT NULL,
//         level_label VARCHAR(50) NOT NULL,
//         hours INT NOT NULL,
//         price INT NOT NULL,
//         syllabus JSON NOT NULL,
//         skills JSON NOT NULL,
//         firewall_config TEXT DEFAULT NULL,
//         is_popular BOOLEAN DEFAULT false,
//         badge_text VARCHAR(50) DEFAULT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         INDEX idx_courses_level (level),
//         INDEX idx_courses_is_popular (is_popular)
//       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
//     `);

//     await query(`
//       CREATE TABLE IF NOT EXISTS cart_items (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT NOT NULL,
//         course_id INT NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         UNIQUE KEY unique_user_course (user_id, course_id),
//         INDEX idx_cart_items_user_id (user_id),
//         INDEX idx_cart_items_course_id (course_id),
//         FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
//         FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
//       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
//     `);

//     await query(`
//       CREATE TABLE IF NOT EXISTS orders (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT NOT NULL,
//         total INT NOT NULL,
//         status ENUM('pending', 'paid', 'active', 'completed') DEFAULT 'pending',
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         INDEX idx_orders_user_id (user_id),
//         FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
//       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
//     `);

//     await query(`
//       CREATE TABLE IF NOT EXISTS order_items (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         order_id INT NOT NULL,
//         course_id INT NOT NULL,
//         price INT NOT NULL,
//         INDEX idx_order_items_order_id (order_id),
//         FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
//         FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
//       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
//     `);

//     await query(`
//       CREATE TABLE IF NOT EXISTS contact_messages (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         name VARCHAR(255) NOT NULL,
//         email VARCHAR(255) NOT NULL,
//         phone VARCHAR(50) DEFAULT '',
//         message TEXT NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
//     `);

//     console.log('✅ Database schema initialized');

//     const courseCount = await queryOne('SELECT COUNT(*) as count FROM courses');
    
//     if (parseInt(courseCount.count) === 0) {
//       console.log('🌱 Seeding courses...');
      
//       const courses = [
//         {
//           title: 'Введение в кибербезопасность',
//           description: 'Курс для тех, кто хочет понять основы информационной безопасности и защитить себя и свой бизнес от базовых угроз.',
//           duration: '4 недели',
//           level: 'beginner',
//           level_label: 'Начинающий',
//           hours: 16,
//           price: 14900,
//           syllabus: JSON.stringify(['Основные понятия ИБ: конфиденциальность, целостность, доступность', 'Классификация угроз и уязвимостей', 'Основы криптографии', 'Безопасность в интернете и социальная инженерия']),
//           skills: JSON.stringify(['Понимание основ ИБ', 'Выявление базовых угроз', 'Защита личных данных']),
//           firewall_config: null,
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Основы сетевой безопасности',
//           description: 'Изучите основы защиты сетевой инфраструктуры, настройку фаерволов и безопасную работу в сети.',
//           duration: '5 недель',
//           level: 'beginner',
//           level_label: 'Начинающий',
//           hours: 20,
//           price: 19900,
//           syllabus: JSON.stringify(['Модель OSI и TCP/IP', 'Типы сетевых атак', 'Настройка базовых правил фаервола', 'VPN и безопасное подключение']),
//           skills: JSON.stringify(['Настройка простых фаерволов', 'Анализ сетевого трафика', 'Защита Wi-Fi сетей']),
//           firewall_config: 'Базовая настройка iptables: разрешить SSH, HTTP, HTTPS, запретить все остальное',
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Этичный хакинг',
//           description: 'Полный курс по тестированию на проникновение. Научитесь находить уязвимости как настоящий белый хакер.',
//           duration: '8 недель',
//           level: 'middle',
//           level_label: 'Средний',
//           hours: 40,
//           price: 29900,
//           syllabus: JSON.stringify(['Сбор информации (OSINT)', 'Сканирование сетей (Nmap)', 'Эксплуатация уязвимостей (Metasploit)', 'Пост-эксплуатация и закрепление']),
//           skills: JSON.stringify(['Работа с Kali Linux', 'Пентест веб-приложений', 'Составление отчетов']),
//           firewall_config: null,
//           is_popular: true,
//           badge_text: '🔥 Хит'
//         },
//         {
//           title: 'Защита сетей и SOC',
//           description: 'Настройка файрволов, SIEM-системы, обнаружение вторжений, анализ трафика и реагирование на инциденты.',
//           duration: '10 недель',
//           level: 'middle',
//           level_label: 'Средний',
//           hours: 50,
//           price: 39900,
//           syllabus: JSON.stringify(['Архитектура сети и зоны безопасности', 'Настройка межсетевых экранов (фаерволов)', 'Внедрение и настройка SIEM (Wazuh, ELK)', 'Анализ инцидентов и реагирование']),
//           skills: JSON.stringify(['Настройка корпоративных фаерволов', 'Работа с SIEM системами', 'Обнаружение атак']),
//           firewall_config: `=== НАСТРОЙКИ ФАЕРВОЛА (iptables/nftables) ===

// # Базовые правила для сервера:
// 1. Разрешить SSH (порт 22) только с доверенных IP
// 2. Разрешить HTTP (80) и HTTPS (443) для всех
// 3. Запретить все входящие подключения по умолчанию
// 4. Разрешить уже установленные соединения
// 5. Настроить защиту от SYN-flood атак

// # Пример правил iptables:
// iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
// iptables -A INPUT -p tcp --dport 22 -s 192.168.1.0/24 -j ACCEPT
// iptables -A INPUT -p tcp --dport 80 -j ACCEPT
// iptables -A INPUT -p tcp --dport 443 -j ACCEPT
// iptables -A INPUT -j DROP

// # Защита от SYN-flood:
// iptables -A INPUT -p tcp --syn -m limit --limit 1/s -j ACCEPT

// # Логирование подозрительного трафика:
// iptables -A INPUT -j LOG --log-prefix "FIREWALL: " --log-level 4`,
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Безопасная разработка',
//           description: 'Внедрение безопасности в процесс разработки. DevSecOps подход и защита кода.',
//           duration: '6 недель',
//           level: 'middle',
//           level_label: 'Средний',
//           hours: 30,
//           price: 24900,
//           syllabus: JSON.stringify(['OWASP Top 10', 'SAST и DAST инструменты', 'Безопасность API', 'Код-ревью с фокусом на безопасность']),
//           skills: JSON.stringify(['Поиск уязвимостей в коде', 'Внедрение DevSecOps', 'Защита API']),
//           firewall_config: null,
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Продвинутый пентест',
//           description: 'Глубокое погружение в пентест корпоративных сетей и Active Directory.',
//           duration: '12 недель',
//           level: 'advanced',
//           level_label: 'Продвинутый',
//           hours: 60,
//           price: 49900,
//           syllabus: JSON.stringify(['Атаки на Active Directory', 'Обход средств защиты (AV/EDR)', 'Пост-эксплуатация', 'Написание собственных эксплойтов']),
//           skills: JSON.stringify(['Пентест AD', 'Обход EDR', 'Написание эксплойтов на Python']),
//           firewall_config: null,
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Cloud Security Expert',
//           description: 'Защита облачной инфраструктуры AWS/Azure, управление доступом и compliance.',
//           duration: '8 недель',
//           level: 'advanced',
//           level_label: 'Продвинутый',
//           hours: 45,
//           price: 44900,
//           syllabus: JSON.stringify(['Модель общей ответственности в облаке', 'IAM и управление доступом', 'Шифрование данных в облаке', 'Cloud-native security tools']),
//           skills: JSON.stringify(['Настройка безопасности AWS/Azure', 'Cloud compliance', 'Защита контейнеров']),
//           firewall_config: 'В облачных средах используются Security Groups (AWS) или Network Security Groups (Azure) для управления трафиком между подсетями.',
//           is_popular: true,
//           badge_text: '🔥 Новинка'
//         },
//         {
//           title: 'Основы криптографии',
//           description: 'Изучение шифрования, хеширования и цифровых подписей.',
//           duration: '5 недель',
//           level: 'beginner',
//           level_label: 'Начинающий',
//           hours: 20,
//           price: 17900,
//           syllabus: JSON.stringify(['Симметричное шифрование (AES)', 'Асимметричное шифрование (RSA)', 'Хеш-функции (SHA)', 'PKI и цифровые сертификаты']),
//           skills: JSON.stringify(['Понимание алгоритмов шифрования', 'Работа с OpenSSL', 'Настройка TLS']),
//           firewall_config: null,
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Reverse Engineering',
//           description: 'Анализ вредоносного ПО, дизассемблирование и отладка.',
//           duration: '10 недель',
//           level: 'advanced',
//           level_label: 'Продвинутый',
//           hours: 50,
//           price: 54900,
//           syllabus: JSON.stringify(['Основы ассемблера x86/x64', 'Работа с IDA Pro и Ghidra', 'Анализ malware-образцов', 'Обход анти-отладки']),
//           skills: JSON.stringify(['Анализ вредоносного ПО', 'Работа с дизассемблерами', 'Написание скриптов для IDA']),
//           firewall_config: null,
//           is_popular: false,
//           badge_text: null
//         },
//         {
//           title: 'Web Security',
//           description: 'OWASP Top 10, поиск и эксплуатация уязвимостей веб-приложений.',
//           duration: '7 недель',
//           level: 'middle',
//           level_label: 'Средний',
//           hours: 35,
//           price: 27900,
//           syllabus: JSON.stringify(['SQL-инъекции', 'XSS и CSRF', 'SSRF и XXE', 'Защита с помощью WAF']),
//           skills: JSON.stringify(['Поиск веб-уязвимостей', 'Настройка WAF', 'Безопасная разработка веб-приложений']),
//           firewall_config: 'Для защиты веб-приложений рекомендуется настроить WAF (Web Application Firewall) с правилами блокировки SQLi и XSS.',
//           is_popular: false,
//           badge_text: null
//         }
//       ];

//       for (const course of courses) {
//         await query(
//           `INSERT INTO courses (title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text)
//            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//           [course.title, course.description, course.duration, course.level, course.level_label, course.hours, course.price, course.syllabus, course.skills, course.firewall_config, course.is_popular, course.badge_text]
//         );
//       }

//       console.log('✅ Seeded 10 courses into database');
//     }
//   } catch (error) {
//     console.error('❌ Database initialization error:', error);
//     throw error;
//   }
// };

// export default pool;
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  database: process.env.DB_NAME || 'cybersafe',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection()
  .then(connection => {
    console.log('✅ Connected to MySQL database');
    connection.release();
  })
  .catch(err => {
    console.error('❌ MySQL connection error:', err);
    process.exit(-1);
  });

export const query = async (text, params = []) => {
  try {
    const [rows] = await pool.execute(text, params);
    return rows;
  } catch (error) {
    console.error('Query error:', error);
    throw error;
  }
};

export const queryOne = async (text, params = []) => {
  const rows = await query(text, params);
  return rows[0] || null;
};

export const queryAll = async (text, params = []) => {
  return await query(text, params);
};

export const initDatabase = async () => {
  try {
    console.log('🔄 Initializing database schema...');
    
    // Таблица users
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullname VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(50) DEFAULT '',
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_users_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица courses
    await query(`
      CREATE TABLE IF NOT EXISTS courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        duration VARCHAR(100) NOT NULL,
        level ENUM('beginner', 'middle', 'advanced') NOT NULL,
        level_label VARCHAR(50) NOT NULL,
        hours INT NOT NULL,
        price INT NOT NULL,
        syllabus JSON NOT NULL,
        skills JSON NOT NULL,
        firewall_config TEXT DEFAULT NULL,
        is_popular BOOLEAN DEFAULT false,
        badge_text VARCHAR(50) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_courses_level (level),
        INDEX idx_courses_is_popular (is_popular)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица уроков
    await query(`
      CREATE TABLE IF NOT EXISTS lessons (
        id INT AUTO_INCREMENT PRIMARY KEY,
        course_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        content LONGTEXT NOT NULL,
        order_number INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_lessons_course_id (course_id),
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица доступа к курсам (кто какие курсы купил)
    await query(`
      CREATE TABLE IF NOT EXISTS user_course_access (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        course_id INT NOT NULL,
        purchased_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_user_course (user_id, course_id),
        INDEX idx_access_user_id (user_id),
        INDEX idx_access_course_id (course_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица cart_items
    await query(`
      CREATE TABLE IF NOT EXISTS cart_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        course_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_user_course (user_id, course_id),
        INDEX idx_cart_items_user_id (user_id),
        INDEX idx_cart_items_course_id (course_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица orders
    await query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        total INT NOT NULL,
        status ENUM('pending', 'paid', 'active', 'completed') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_orders_user_id (user_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица order_items
    await query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        course_id INT NOT NULL,
        price INT NOT NULL,
        INDEX idx_order_items_order_id (order_id),
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица contact_messages
    await query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) DEFAULT '',
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log('✅ Database schema initialized');

    // Проверяем и добавляем курсы
    const courseCount = await queryOne('SELECT COUNT(*) as count FROM courses');
    
    if (parseInt(courseCount.count) === 0) {
      console.log('🌱 Seeding courses...');
      
      const courses = [
        {
          title: 'Введение в кибербезопасность',
          description: 'Курс для тех, кто хочет понять основы информационной безопасности и защитить себя и свой бизнес от базовых угроз.',
          duration: '4 недели',
          level: 'beginner',
          level_label: 'Начинающий',
          hours: 16,
          price: 14900,
          syllabus: JSON.stringify(['Основные понятия ИБ: конфиденциальность, целостность, доступность', 'Классификация угроз и уязвимостей', 'Основы криптографии', 'Безопасность в интернете и социальная инженерия']),
          skills: JSON.stringify(['Понимание основ ИБ', 'Выявление базовых угроз', 'Защита личных данных']),
          firewall_config: null,
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Основы сетевой безопасности',
          description: 'Изучите основы защиты сетевой инфраструктуры, настройку фаерволов и безопасную работу в сети.',
          duration: '5 недель',
          level: 'beginner',
          level_label: 'Начинающий',
          hours: 20,
          price: 19900,
          syllabus: JSON.stringify(['Модель OSI и TCP/IP', 'Типы сетевых атак', 'Настройка базовых правил фаервола', 'VPN и безопасное подключение']),
          skills: JSON.stringify(['Настройка простых фаерволов', 'Анализ сетевого трафика', 'Защита Wi-Fi сетей']),
          firewall_config: 'Базовая настройка iptables: разрешить SSH, HTTP, HTTPS, запретить все остальное',
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Этичный хакинг',
          description: 'Полный курс по тестированию на проникновение. Научитесь находить уязвимости как настоящий белый хакер.',
          duration: '8 недель',
          level: 'middle',
          level_label: 'Средний',
          hours: 40,
          price: 29900,
          syllabus: JSON.stringify(['Сбор информации (OSINT)', 'Сканирование сетей (Nmap)', 'Эксплуатация уязвимостей (Metasploit)', 'Пост-эксплуатация и закрепление']),
          skills: JSON.stringify(['Работа с Kali Linux', 'Пентест веб-приложений', 'Составление отчетов']),
          firewall_config: null,
          is_popular: true,
          badge_text: '🔥 Хит'
        },
        {
          title: 'Защита сетей и SOC',
          description: 'Настройка файрволов, SIEM-системы, обнаружение вторжений, анализ трафика и реагирование на инциденты.',
          duration: '10 недель',
          level: 'middle',
          level_label: 'Средний',
          hours: 50,
          price: 39900,
          syllabus: JSON.stringify(['Архитектура сети и зоны безопасности', 'Настройка межсетевых экранов (фаерволов)', 'Внедрение и настройка SIEM (Wazuh, ELK)', 'Анализ инцидентов и реагирование']),
          skills: JSON.stringify(['Настройка корпоративных фаерволов', 'Работа с SIEM системами', 'Обнаружение атак']),
          firewall_config: `=== НАСТРОЙКИ ФАЕРВОЛА (iptables/nftables) ===

# Базовые правила для сервера:
1. Разрешить SSH (порт 22) только с доверенных IP
2. Разрешить HTTP (80) и HTTPS (443) для всех
3. Запретить все входящие подключения по умолчанию
4. Разрешить уже установленные соединения
5. Настроить защиту от SYN-flood атак

# Пример правил iptables:
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A INPUT -p tcp --dport 22 -s 192.168.1.0/24 -j ACCEPT
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT
iptables -A INPUT -j DROP

# Защита от SYN-flood:
iptables -A INPUT -p tcp --syn -m limit --limit 1/s -j ACCEPT

# Логирование подозрительного трафика:
iptables -A INPUT -j LOG --log-prefix "FIREWALL: " --log-level 4`,
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Безопасная разработка',
          description: 'Внедрение безопасности в процесс разработки. DevSecOps подход и защита кода.',
          duration: '6 недель',
          level: 'middle',
          level_label: 'Средний',
          hours: 30,
          price: 24900,
          syllabus: JSON.stringify(['OWASP Top 10', 'SAST и DAST инструменты', 'Безопасность API', 'Код-ревью с фокусом на безопасность']),
          skills: JSON.stringify(['Поиск уязвимостей в коде', 'Внедрение DevSecOps', 'Защита API']),
          firewall_config: null,
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Продвинутый пентест',
          description: 'Глубокое погружение в пентест корпоративных сетей и Active Directory.',
          duration: '12 недель',
          level: 'advanced',
          level_label: 'Продвинутый',
          hours: 60,
          price: 49900,
          syllabus: JSON.stringify(['Атаки на Active Directory', 'Обход средств защиты (AV/EDR)', 'Пост-эксплуатация', 'Написание собственных эксплойтов']),
          skills: JSON.stringify(['Пентест AD', 'Обход EDR', 'Написание эксплойтов на Python']),
          firewall_config: null,
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Cloud Security Expert',
          description: 'Защита облачной инфраструктуры AWS/Azure, управление доступом и compliance.',
          duration: '8 недель',
          level: 'advanced',
          level_label: 'Продвинутый',
          hours: 45,
          price: 44900,
          syllabus: JSON.stringify(['Модель общей ответственности в облаке', 'IAM и управление доступом', 'Шифрование данных в облаке', 'Cloud-native security tools']),
          skills: JSON.stringify(['Настройка безопасности AWS/Azure', 'Cloud compliance', 'Защита контейнеров']),
          firewall_config: 'В облачных средах используются Security Groups (AWS) или Network Security Groups (Azure) для управления трафиком между подсетями.',
          is_popular: true,
          badge_text: '🔥 Новинка'
        },
        {
          title: 'Основы криптографии',
          description: 'Изучение шифрования, хеширования и цифровых подписей.',
          duration: '5 недель',
          level: 'beginner',
          level_label: 'Начинающий',
          hours: 20,
          price: 17900,
          syllabus: JSON.stringify(['Симметричное шифрование (AES)', 'Асимметричное шифрование (RSA)', 'Хеш-функции (SHA)', 'PKI и цифровые сертификаты']),
          skills: JSON.stringify(['Понимание алгоритмов шифрования', 'Работа с OpenSSL', 'Настройка TLS']),
          firewall_config: null,
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Reverse Engineering',
          description: 'Анализ вредоносного ПО, дизассемблирование и отладка.',
          duration: '10 недель',
          level: 'advanced',
          level_label: 'Продвинутый',
          hours: 50,
          price: 54900,
          syllabus: JSON.stringify(['Основы ассемблера x86/x64', 'Работа с IDA Pro и Ghidra', 'Анализ malware-образцов', 'Обход анти-отладки']),
          skills: JSON.stringify(['Анализ вредоносного ПО', 'Работа с дизассемблерами', 'Написание скриптов для IDA']),
          firewall_config: null,
          is_popular: false,
          badge_text: null
        },
        {
          title: 'Web Security',
          description: 'OWASP Top 10, поиск и эксплуатация уязвимостей веб-приложений.',
          duration: '7 недель',
          level: 'middle',
          level_label: 'Средний',
          hours: 35,
          price: 27900,
          syllabus: JSON.stringify(['SQL-инъекции', 'XSS и CSRF', 'SSRF и XXE', 'Защита с помощью WAF']),
          skills: JSON.stringify(['Поиск веб-уязвимостей', 'Настройка WAF', 'Безопасная разработка веб-приложений']),
          firewall_config: 'Для защиты веб-приложений рекомендуется настроить WAF (Web Application Firewall) с правилами блокировки SQLi и XSS.',
          is_popular: false,
          badge_text: null
        }
      ];

      for (const course of courses) {
        await query(
          `INSERT INTO courses (title, description, duration, level, level_label, hours, price, syllabus, skills, firewall_config, is_popular, badge_text)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [course.title, course.description, course.duration, course.level, course.level_label, course.hours, course.price, course.syllabus, course.skills, course.firewall_config, course.is_popular, course.badge_text]
        );
      }

      console.log('✅ Seeded 10 courses into database');
    }

    // Добавляем уроки для курсов
    const lessonsCount = await queryOne('SELECT COUNT(*) as count FROM lessons');
    if (parseInt(lessonsCount.count) === 0) {
      console.log('🌱 Seeding lessons...');
      
      const lessons = [
        // Курс #1 "Введение в кибербезопасность"
        { course_id: 1, title: 'Что такое информационная безопасность?', content: 'Конфиденциальность, целостность, доступность — три основных принципа ИБ.', order_number: 1 },
        { course_id: 1, title: 'Основные угрозы и уязвимости', content: 'Вирусы, фишинг, социальная инженерия — как распознать и защититься.', order_number: 2 },
        { course_id: 1, title: 'Основы криптографии', content: 'Шифрование, хеширование, цифровые подписи.', order_number: 3 },
        
        // Курс #2 "Основы сетевой безопасности"
        { course_id: 2, title: 'Модель OSI и TCP/IP', content: 'Стек протоколов, уровни модели OSI.', order_number: 1 },
        { course_id: 2, title: 'Настройка фаервола', content: 'Правила iptables, разрешение и блокировка портов.', order_number: 2 },
        { course_id: 2, title: 'VPN и безопасное подключение', content: 'Настройка VPN сервера и клиента.', order_number: 3 },
        
        // Курс #3 "Этичный хакинг"
        { course_id: 3, title: 'Введение в Kali Linux', content: 'Установка, основные инструменты.', order_number: 1 },
        { course_id: 3, title: 'Сбор информации (OSINT)', content: 'Инструменты для разведки: theHarvester, Maltego.', order_number: 2 },
        { course_id: 3, title: 'Сканирование сетей (Nmap)', content: 'Поиск открытых портов и служб, скрипты NSE.', order_number: 3 },
        { course_id: 3, title: 'Эксплуатация уязвимостей (Metasploit)', content: 'Использование эксплойтов, шелл-коды.', order_number: 4 },
        
        // Курс #4 "Защита сетей и SOC"
        { course_id: 4, title: 'Архитектура сети и зоны безопасности', content: 'DMZ, внутренние сети, сегментация.', order_number: 1 },
        { course_id: 4, title: 'Настройка межсетевых экранов', content: 'Правила фаервола, IPS/IDS.', order_number: 2 },
        
        // Курс #5 "Безопасная разработка"
        { course_id: 5, title: 'OWASP Top 10', content: 'Основные уязвимости веб-приложений.', order_number: 1 },
        { course_id: 5, title: 'SAST и DAST инструменты', content: 'Статический и динамический анализ кода.', order_number: 2 },
      ];

      for (const lesson of lessons) {
        await query(
          'INSERT INTO lessons (course_id, title, content, order_number) VALUES (?, ?, ?, ?)',
          [lesson.course_id, lesson.title, lesson.content, lesson.order_number]
        );
      }
      console.log('✅ Seeded lessons');
    }

  } catch (error) {
    console.error('❌ Database initialization error:', error);
    throw error;
  }
};

export default pool;