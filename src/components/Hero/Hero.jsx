import React from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin, Calendar } from 'lucide-react';

const Hero = ({ onScroll }) => {
  return (
    <section id="home" className="hero-section" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative',
      paddingTop: '6rem',
      paddingBottom: '4rem'
    }}>
      <div className="hero-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
        gap: '4rem',
        alignItems: 'center',
        width: '100%'
      }}>
        {/* Left Column */}
        <div className="hero-content">
          <p className="hero-greeting" style={{
            fontSize: '1.25rem',
            color: 'var(--purple-light)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            fontWeight: '600'
          }}>
            Hello, world. I am
          </p>
          <h1 style={{
            fontSize: 'clamp(3rem, 6vw, 5rem)',
            lineHeight: '1.1',
            marginBottom: '1rem',
            letterSpacing: '-2px'
          }}>
            Bianca <br />
            <span className="gradient-text">Lorencato.</span>
          </h1>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            color: 'var(--text-muted)',
            marginBottom: '2rem',
            fontWeight: '500',
            maxWidth: '800px'
          }}>
            I build software.
          </h2>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-muted)',
            maxWidth: '600px',
            lineHeight: '1.6',
            marginBottom: '3rem'
          }}>
            I'm a software developer specializing in high-quality web applications, AI automations, and intelligent agents, with a strong focus on clean and scalable engineering.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginLeft: '1rem' }}>
              <a href={import.meta.env.VITE_URL_GIT} target="_blank" rel="noreferrer" className="social-icon">
                <Github size={24} />
              </a>
              <a href={import.meta.env.VITE_LINK} target="_blank" rel="noreferrer" className="social-icon">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${import.meta.env.VITE_EMAIL}`} className="social-icon">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Info */}
        <div id="information" className="hero-contact glass-panel" style={{ padding: '2.5rem', borderRadius: '24px', background: 'linear-gradient(145deg, rgba(30, 19, 43, 0.4), rgba(10, 5, 20, 0.7))' }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Let's build something <span className="gradient-text">exceptional</span>.</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            I am currently available for freelance opportunities or full-time roles. If you have a project that needs a creative touch and solid engineering, I'd love to hear about it.
          </p>
          
          <div className="contact-details" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="contact-icon" style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(142, 45, 226, 0.1)', color: 'var(--purple-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Mail size={18} /></div>
              <div>
                <span className="contact-label" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</span>
                <a href={`mailto:${import.meta.env.VITE_EMAIL}`} className="contact-value" style={{ fontFamily: 'var(--font-display)', color: 'var(--purple-light)', textDecoration: 'none', transition: 'color 0.3s' }}>{import.meta.env.VITE_EMAIL}</a>
              </div>
            </div>
            
            <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="contact-icon" style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(142, 45, 226, 0.1)', color: 'var(--purple-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MapPin size={18} /></div>
              <div>
                <span className="contact-label" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Location</span>
                <span className="contact-value" style={{ color: 'var(--text-main)', fontFamily: 'var(--font-display)' }}>São Paulo, Brazil</span>
              </div>
            </div>

            <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="contact-icon" style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(142, 45, 226, 0.1)', color: 'var(--purple-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Calendar size={18} /></div>
              <div>
                <span className="contact-label" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Availability</span>
                <span className="contact-value" style={{ color: 'var(--text-main)', fontFamily: 'var(--font-display)' }}>Open for new opportunities</span>
              </div>
            </div>
          </div>

          <a href={import.meta.env.VITE_LINK} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
            Send Message
          </a>
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        animation: 'bounce 2s infinite',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: '0.6'
      }}>
        <div onClick={onScroll} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', scrollMarginTop: '5px' }}>
          <span style={{ fontSize: '0.875rem', marginBottom: '0.5rem', letterSpacing: '1px' }}>Scroll</span>
          <ChevronDown size={20} />
        </div>
      </div>

      <style>{`
        .social-icon {
          color: var(--text-main);
          transition: color 0.3s;
        }
        .social-icon:hover {
          color: var(--purple-light);
        }
        .contact-value:hover {
          color: var(--primary-glow) !important;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
          40% { transform: translateY(-10px) translateX(-50%); }
          60% { transform: translateY(-5px) translateX(-50%); }
        }
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .hero-section {
            padding-top: 8rem !important;
          }
          .hero-contact {
            margin-bottom: 4rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
