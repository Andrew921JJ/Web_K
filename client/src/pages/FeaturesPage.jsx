export default function FeaturesPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>Наши <span className="gradient-text">преимущества</span></h1>
          <p>Почему CyberSafe — лучший выбор для вашего будущего в кибербезопасности</p>
        </div>
      </section>

      <section className="features" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Практика 70%</h3>
              <p>Лаборатории с реальными кейсами, виртуальные стенды для отработки атак и защиты. Вы не просто учите теорию — вы применяете её на практике.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Сертификаты</h3>
              <p>Государственного образца и международные партнерские сертификаты. Ваши знания будут подтверждены документально.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Карьерный центр</h3>
              <p>Помощь в трудоустройстве, стажировки в крупных компаниях. Наши выпускники работают в Сбере, Яндексе, Kaspersky.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Актуальные знания</h3>
              <p>Программа обновляется каждые 3 месяца под новые угрозы. Вы учитесь только тому, что работает сейчас.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Эксперты-практики</h3>
              <p>Преподаватели — действующие специалисты из топовых компаний. Они делятся реальным опытом, а не сухой теорией.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">◈</div>
              <h3>Сообщество</h3>
              <p>Закрытый клуб выпускников, совместные CTF-соревнования, воркшопы и карьерные треки.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features" style={{ background: 'rgba(0, 0, 0, 0.3)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Наши <span className="gradient-text">результаты</span></h2>
            <p>Цифры, которые говорят сами за себя</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap', textAlign: 'center' }}>
            <div>
              <div className="stat-number" style={{ fontSize: '3rem' }}>5+</div>
              <div className="stat-label">лет на рынке</div>
            </div>
            <div>
              <div className="stat-number" style={{ fontSize: '3rem' }}>2500+</div>
              <div className="stat-label">выпускников</div>
            </div>
            <div>
              <div className="stat-number" style={{ fontSize: '3rem' }}>98%</div>
              <div className="stat-label">трудоустройство</div>
            </div>
            <div>
              <div className="stat-number" style={{ fontSize: '3rem' }}>50+</div>
              <div className="stat-label">компаний-партнеров</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
