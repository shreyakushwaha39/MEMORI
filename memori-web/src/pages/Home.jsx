import ThemeToggle from "../components/ThemeToggle";
import { Link } from "react-router-dom";

function Home({ theme, toggleTheme }) {
  return (
    <main className="app-shell">

      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="aurora aurora-three"></div>

      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">m</span>
          <span>memori</span>
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <ThemeToggle
            theme={theme}
            onToggle={toggleTheme}
          />

          <Link to="/login" className="login-button">
            Sign in
          </Link>
        </div>
      </nav>

      <section className="hero">

        <div className="hero-content">

          <div className="eyebrow">
            <span className="status-dot"></span>
            YOUR MEMORIES, REIMAGINED
          </div>

          <h1>
            Every photo has
            <br />
            a <span>story.</span>
          </h1>

          <p className="hero-description">
            Your gallery remembers everything.

            MEMORI brings your photos and videos together,
            organizes them intelligently, and helps you
            rediscover the moments that matter.
          </p>

          <div className="hero-actions">

            <Link to="/signup" className="primary-button">
              Get started <span>↗</span>
            </Link>

            <a href="#features" className="secondary-button">
              Explore MEMORI
            </a>

          </div>

          <div className="hero-note">
            <span>✦</span>
            Automatically synced. Intelligently organized.
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-glow"></div>

          <div className="memory-card">

            <div className="memory-image">

              <div className="image-overlay">

                <span className="image-label">
                  A MOMENT TO REMEMBER
                </span>

                <h3>
                  Somewhere
                  <br />
                  between dreams.
                </h3>

              </div>

            </div>

            <div className="memory-info">

              <div>
                <span className="memory-date">
                  YOUR MEMORIES
                </span>

                <h4>Little moments, forever.</h4>
              </div>

              <span className="heart-icon">♡</span>

            </div>

          </div>

          <div className="floating-note note-one">
            <span>✦</span> AI organized
          </div>

          <div className="floating-note note-two">
            <span>♡</span> Your memories
          </div>

        </div>

      </section>

      <section className="feature-strip" id="features">

        <div>
          <span className="feature-symbol">✧</span>
          <p>Smart organization</p>
        </div>

        <div>
          <span className="feature-symbol">⌕</span>
          <p>AI-powered search</p>
        </div>

        <div>
          <span className="feature-symbol">◷</span>
          <p>Rediscover memories</p>
        </div>

        <div>
          <span className="feature-symbol">◇</span>
          <p>Private vault</p>
        </div>

      </section>

      <footer id="about">
        <span>MEMORI © 2026</span>
        <span>Made for the moments that matter.</span>
      </footer>

    </main>
  );
}

export default Home;