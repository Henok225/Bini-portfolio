import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Truck, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Star,
  ExternalLink,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('electrician');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const electricianSkills = [
    "Residential & Commercial Wiring",
    "Panel Upgrades & Circuit Breakers",
    "Lighting Installation (LED & Smart)",
    "Electrical Troubleshooting",
    "EV Charger Installation",
    "Safety Inspections & Code Compliance"
  ];

  const deliverySkills = [
    "Timed-Critical Logistics",
    "Safe Goods Handling",
    "Multi-Route Optimization",
    "Last-Mile Delivery Expertise",
    "Real-time Tracking & Updates",
    "Customer Service Excellence"
  ];

  const projects = [
    {
      title: "Smart Home Integration",
      category: "electrician",
      desc: "Full home automation setup including smart lighting and security.",
      icon: <Zap color="#eab308" />
    },
    {
      title: "Express Logistics Contract",
      category: "delivery",
      desc: "Managed over 200+ high-priority deliveries weekly with 100% success rate.",
      icon: <Truck color="#3b82f6" />
    },
    {
      title: "Commercial Panel Upgrade",
      category: "electrician",
      desc: "Upgraded a 400-amp service for a local manufacturing facility.",
      icon: <Zap color="#eab308" />
    }
  ];

  return (
    <div className="portfolio-container">
      <style>{`
        :root {
          --primary: #0f172a;
          --electrician-accent: #eab308;
          --delivery-accent: #3b82f6;
          --bg-light: #f8fafc;
          --white: #ffffff;
          --text-main: #1e293b;
          --text-muted: #64748b;
          --radius: 1rem;
          --radius-lg: 1.5rem;
          --transition: all 0.3s ease;
        }

        * { box-sizing: border-box; }

        .portfolio-container {
          min-height: 100-vh;
          background: var(--bg-light);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: var(--text-main);
          margin: 0;
          padding: 0;
        }

        /* Navigation */
        .navbar {
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          transition: var(--transition);
          padding: 1.25rem 0;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          padding: 0.75rem 0;
        }

        .nav-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: -1px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-box {
          background: var(--primary);
          color: white;
          padding: 0.2rem 0.6rem;
          border-radius: 0.25rem;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        @media (max-width: 768px) { .nav-links { display: none; } }

        .nav-links a {
          text-decoration: none;
          color: inherit;
          font-weight: 600;
          transition: var(--transition);
        }

        .nav-links a:hover { color: var(--electrician-accent); }

        /* Hero */
        .hero {
          padding: 8rem 1.5rem 5rem;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        @media (max-width: 768px) { .hero { grid-template-columns: 1fr; text-align: center; } }

        .badge {
          display: inline-block;
          background: #fef9c3;
          color: #854d0e;
          padding: 0.4rem 1rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .hero h1 {
          font-size: clamp(2.5rem, 8vw, 4.5rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .hero h1 span { color: #94a3b8; }

        .hero p {
          font-size: 1.25rem;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 500px;
          margin-bottom: 2rem;
        }

        .hero-btns {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) { .hero-btns { justify-content: center; } }

        .btn-primary {
          background: var(--primary);
          color: white;
          padding: 1rem 2rem;
          border-radius: var(--radius);
          text-decoration: none;
          font-weight: 700;
          transition: var(--transition);
        }

        .btn-primary:hover { transform: translateY(-3px); background: #1e293b; }

        .hero-img-container {
          position: relative;
          aspect-ratio: 1;
          background: #e2e8f0;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .img-overlay {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          right: 1.5rem;
          background: rgba(255, 255, 255, 0.9);
          padding: 1.5rem;
          border-radius: var(--radius);
          display: flex;
          justify-content: space-around;
        }

        /* Services */
        .services-section {
          padding: 6rem 1.5rem;
          background: var(--white);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .tab-switcher {
          display: inline-flex;
          background: var(--bg-light);
          padding: 0.3rem;
          border-radius: var(--radius);
          margin-top: 2rem;
        }

        .tab-btn {
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: calc(var(--radius) - 0.2rem);
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: var(--transition);
          background: transparent;
          color: var(--text-muted);
        }

        .tab-btn.active {
          background: var(--white);
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .tab-btn.active.electrician { color: var(--electrician-accent); }
        .tab-btn.active.delivery { color: var(--delivery-accent); }

        .services-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 768px) { .services-grid { grid-template-columns: 1fr; } }

        .skill-list {
          list-style: none;
          padding: 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .skill-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
        }

        /* Work Grid */
        .work-section { padding: 6rem 1.5rem; max-width: 1200px; margin: 0 auto; }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-card {
          background: var(--white);
          padding: 2rem;
          border-radius: var(--radius-lg);
          border: 1px solid #f1f5f9;
          transition: var(--transition);
        }

        .project-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }

        /* Contact */
        .contact-section { padding: 6rem 1.5rem; background: var(--white); }
        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        @media (max-width: 768px) { .contact-container { grid-template-columns: 1fr; } }

        .contact-form {
          background: var(--bg-light);
          padding: 2.5rem;
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .input-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .input-group label { font-weight: 700; font-size: 0.9rem; }
        .input-group input, .input-group select, .input-group textarea {
          padding: 0.8rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          font-family: inherit;
        }
      `}</style>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="logo">
            <span className="logo-box">B</span>
            <span>BINIAM</span>
          </div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="mobile-toggle" style={{ display: 'none' }} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <header className="hero">
        <div>
          <span className="badge">Available for Work</span>
          <h1>Powering Homes. <br /><span>Delivering Results.</span></h1>
          <p>I'm Biniam—a certified electrician and professional delivery specialist. I bring precision and reliability to every task.</p>
          <div className="hero-btns">
            <a href="#contact" className="btn-primary">Book My Services</a>
          </div>
        </div>
        <div className="hero-img-container">
          <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>[ Professional Photo ]</span>
          <div className="img-overlay">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b' }}>EXPERIENCE</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>5+ Years</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b' }}>RATING</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>5.0 ★</div>
            </div>
          </div>
        </div>
      </header>

      <section id="services" className="services-section">
        <div className="section-header">
          <h2 style={{ fontSize: '3rem', fontWeight: 900 }}>What I Do Best</h2>
          <div className="tab-switcher">
            <button 
              className={`tab-btn electrician ${activeTab === 'electrician' ? 'active' : ''}`}
              onClick={() => setActiveTab('electrician')}
            >
              <Zap size={18} /> Electrician
            </button>
            <button 
              className={`tab-btn delivery ${activeTab === 'delivery' ? 'active' : ''}`}
              onClick={() => setActiveTab('delivery')}
            >
              <Truck size={18} /> Delivery
            </button>
          </div>
        </div>

        <div className="services-grid">
          <div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
              {activeTab === 'electrician' ? "Expert Electrical Solutions" : "Reliable & Fast Delivery"}
            </h3>
            <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
              {activeTab === 'electrician' 
                ? "Safe, efficient, and modern electrical services for residential and commercial properties. From smart home setups to complex troubleshooting."
                : "Ensuring your packages reach their destination safely and on time. Specialized in logistics and multi-route optimization."
              }
            </p>
            <ul className="skill-list">
              {(activeTab === 'electrician' ? electricianSkills : deliverySkills).map((skill, idx) => (
                <li key={idx} className="skill-item">
                  <CheckCircle2 size={18} color={activeTab === 'electrician' ? "#eab308" : "#3b82f6"} />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ background: activeTab === 'electrician' ? '#fef9c3' : '#eff6ff', padding: '2rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <Star color={activeTab === 'electrician' ? '#eab308' : '#3b82f6'} fill="currentColor" />
              <div style={{ fontSize: '2.5rem', fontWeight: 900 }}>99%</div>
              <div style={{ fontWeight: 600, color: '#64748b' }}>Satisfaction</div>
            </div>
            <div style={{ background: '#0f172a', color: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <Clock color="#94a3b8" />
              <div style={{ fontSize: '2.5rem', fontWeight: 900 }}>24/7</div>
              <div style={{ fontWeight: 600, color: '#94a3b8' }}>Available</div>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900 }}>Recent Work</h2>
            <p style={{ color: '#64748b' }}>A history of professional excellence.</p>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>
              <div style={{ marginBottom: '1.5rem' }}>{p.icon}</div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem' }}>{p.title}</h4>
              <p style={{ color: '#64748b', lineHeight: '1.5', marginBottom: '1.5rem' }}>{p.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>
                <span>{p.category}</span>
                <ExternalLink size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div>
            <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '2rem' }}>Ready to start?<br />Let's talk.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '1rem' }}><Mail /></div>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8' }}>EMAIL ME</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>hello@biniam.pro</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '1rem' }}><Phone /></div>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8' }}>CALL ME</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>+1 (555) 000-0000</div>
                </div>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" />
            </div>
            <div className="input-group">
              <label>Service</label>
              <select>
                <option>Electrical Work</option>
                <option>Delivery Inquiry</option>
              </select>
            </div>
            <div className="input-group">
              <label>Message</label>
              <textarea rows="4" placeholder="How can I help you?"></textarea>
            </div>
            <button className="btn-primary" style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              Send Message <ChevronRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <footer style={{ padding: '4rem 1.5rem', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', fontSize: '0.9rem', fontWeight: 600, color: '#64748b' }}>
          <div>© {new Date().getFullYear()} BINIAM — PROFESSIONAL SERVICES.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>LinkedIn</span>
            <span>Instagram</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;