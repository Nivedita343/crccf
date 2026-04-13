
import { FaUserShield, FaSearch, FaBook, FaPhoneAlt, FaShieldAlt, FaGavel } from 'react-icons/fa'

import AIChatbot from '../components/AIChatbot'

function Home() {
  return (
<div className="page home-wrapper">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-icon">
            <FaShieldAlt />
          </div>
          <h1>National Cyber Crime Reporting Portal</h1>
          <p>Report cyber crimes online and help make India cyber safe</p>
          <button className="btn">
            <FaGavel style={{marginRight: '10px'}} />
            Report Now
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Support</span>
          </div>
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Secure</span>
          </div>
          <div className="stat">
            <span className="stat-number">Fast</span>
            <span className="stat-label">Response</span>
          </div>
        </div>
      </section>

      {/* NOTICE */}
      <section className="notice">
        <div className="notice-icon">⚠</div>
        <h2>Important Notice</h2>
        <p>
          This portal is an initiative of Government of India to facilitate victims
          of cyber crime to report their complaints online.
        </p>
      </section>

      {/* SERVICES */}
      <section className="services">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          <div className="card">
            <FaUserShield className="icon" />
            <h3>Report Crime</h3>
            <p>File cyber crime complaints easily and securely</p>
            <div className="card-arrow">→</div>
          </div>

          <div className="card">
            <FaSearch className="icon" />
            <h3>Track Status</h3>
            <p>Monitor your complaint progress in real-time</p>
            <div className="card-arrow">→</div>
          </div>

          <div className="card">
            <FaBook className="icon" />
            <h3>Awareness</h3>
            <p>Learn essential cyber safety tips and best practices</p>
            <div className="card-arrow">→</div>
          </div>
        </div>
      </section>

      {/* HELPLINE */}
      <section className="helpline">
        <div className="helpline-content">
          <FaPhoneAlt className="phone-icon" />
          <div className="helpline-text">
            <h2>Cyber Crime Helpline</h2>
            <h1>1930</h1>
            <p>Call immediately for financial fraud cases</p>
          </div>
        </div>
        <div className="helpline-features">
          <div className="feature">
            <span className="feature-icon">🛡️</span>
            <span>24/7 Available</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📞</span>
            <span>Toll Free</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🌐</span>
            <span>Multi-lingual</span>
          </div>
        </div>
      </section>

      <AIChatbot />
    </div>
  )
}


export default Home