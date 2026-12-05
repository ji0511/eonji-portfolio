
import './App.css'

function App() {
  return (
    <>
      <header className="header">
        <a href="#home" className="logo">EONJI<span>.</span></a>

        <nav className="nav" aria-label="주요 메뉴">
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#strengths">STRENGTHS</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
            <h1>
              배우고 도전하며
              <br />
              <span>성장하는 개발자</span>
            </h1>
            <p className="hero-description">
              새로운 기술을 배우는 것을 두려워하지 않고,
              <br />
              배운 내용을 직접 구현하며 경험으로 만들어 갑니다.
            </p>
            <a href="#about" className="primary-button">
              더 알아보기 <span>↓</span>
            </a>
          </div>

          <div className="hero-card">
            <p className="card-label">MY PROFILE</p>
            <div className="profile-mark">U.</div>
            <h2>EONJI</h2>
            <p>Web Developer Portfolio</p>
            <div className="profile-line"></div>
            <span>LEARN · BUILD · GROW</span>
          </div>
        </section>

        <section id="about" className="section">
          <p className="section-label">01 / ABOUT ME</p>
          <h2 className="section-title">저를 소개합니다.</h2>
          <p className="section-description">
            마케팅에서 IT 분야로, 새로운 가능성을 찾아 도전해 왔습니다.
          </p>

          <div className="about-grid">
            <article className="info-card">
              <span className="info-number">01</span>
              <h3>EDUCATION</h3>
              <p>디지털마케팅학과 전공</p>
              <p>경영학과 복수전공</p>
              <small>경영학 학사</small>
            </article>

            <article className="info-card">
              <span className="info-number">02</span>
              <h3>TRAINING</h3>
              <p>Java 풀스택 개발자 과정</p>
              <small>Java · Spring Boot · JPA · React</small>
              <p>AI 보안·네트워크 분야 실무 인재 양성 교육 프로그램</p>
              <small>리눅스 · Windows Server · Docker</small>
            </article>

            <article className="info-card">
              <span className="info-number">03</span>
              <h3>EXPERIENCE</h3>
              <p>반도체 생산 업무 경험</p>
              <small>약 3년 10개월</small>
              <p>마케팅 업무 경험</p>
              <small>약 1년</small>
            </article>
          </div>
        </section>

        <section id="skills" className="section dark-section">
          <p className="section-label">02 / TECH STACK</p>
          <h2 className="section-title">기술 역량</h2>
          <p className="section-description">
            교육과 팀 프로젝트를 통해 학습하고 활용한 기술입니다.
          </p>

          <div className="skills-grid">
            <article className="skill-card">
              <h3>FRONTEND</h3>
              <p>React</p>
              <p>JavaScript</p>
              <p>HTML · CSS</p>
              <p>Vite</p>
            </article>

            <article className="skill-card">
              <h3>BACKEND</h3>
              <p>Java</p>
              <p>Spring Boot</p>
              <p>JPA</p>
              <p>REST API</p>
            </article>

            <article className="skill-card">
              <h3>DATABASE & TOOLS</h3>
              <p>MariaDB · MySQL</p>
              <p>Git · GitHub</p>
              <p>Spring Security</p>
            </article>
          </div>
        </section>

        <section id="projects" className="section">
          <p className="section-label">03 / PROJECTS</p>
          <h2 className="section-title">프로젝트 경험</h2>
          <p className="section-description">
            배운 기술을 실제 서비스 구현에 적용했습니다.
          </p>

          <article className="project-card">
            <div className="project-top">
              <span className="project-type">TEAM PROJECT</span>
              <span className="project-date">2025</span>
            </div>
            <h3>반려동물 전용 중고 거래 플랫폼</h3>
            <p>
              반려동물 관련 상품을 거래할 수 있는 웹 서비스 프로젝트입니다.
              공지사항과 회원 관련 기능을 담당했습니다.
            </p>

            <div className="project-details">
              <div>
                <strong>MY ROLE</strong>
                <p>공지사항 · 회원가입 · 회원정보 수정 · 회원탈퇴</p>
              </div>
              <div>
                <strong>TECH STACK</strong>
                <p>React · Spring Boot · JPA · MariaDB</p>
              </div>
              <div>
                <strong>IMPLEMENTATION</strong>
                <p>공지사항 조회 및 페이징, 권한별 관리 기능</p>
              </div>
            </div>

            <div className="project-award">
              <span>🏆</span>
              <p>2025 대구 지역 ICT 프로젝트 발표 장려상</p>
            </div>
          </article>
        </section>

        <section id="strengths" className="section dark-section">
          <p className="section-label">04 / STRENGTHS</p>
          <h2 className="section-title">저의 강점</h2>
          <p className="section-description">
            경험을 통해 쌓아 온 세 가지 역량입니다.
          </p>

          <div className="strength-list">
            <article className="strength-item">
              <span>01</span>
              <div>
                <h3>새로운 분야에 대한 학습 능력</h3>
                <p>
                  마케팅에서 IT 분야로 진로를 확장하며 새로운 기술을
                  배우고 팀 프로젝트에 직접 적용했습니다.
                </p>
              </div>
            </article>

            <article className="strength-item">
              <span>02</span>
              <div>
                <h3>문제 분석 및 해결 능력</h3>
                <p>
                  프로젝트에서 사용자와 관리자 권한을 구분하고,
                  공지사항 페이징 및 권한별 관리 기능을 구현했습니다.
                </p>
              </div>
            </article>

            <article className="strength-item">
              <span>03</span>
              <div>
                <h3>책임감과 꾸준함</h3>
                <p>
                  약 3년 10개월간 반도체 생산 업무를 수행하며
                  정해진 절차와 기준을 꾸준히 지켜 왔습니다.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="closing-section">
          <p className="section-label">THANK YOU</p>
          <h2>꾸준히 배우고 성장하겠습니다.</h2>
          <p>방문해 주셔서 감사합니다.</p>
          <a href="#home" className="primary-button">맨 위로 ↑</a>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 EONJI. PORTFOLIO</p>
        <p>LEARN · BUILD · GROW</p>
      </footer>
    </>
  )
}

export default App
