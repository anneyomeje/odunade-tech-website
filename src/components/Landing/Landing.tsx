import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faBriefcase, faRocket, faHeadset} from "@fortawesome/free-solid-svg-icons";
import { faXTwitter, faLinkedinIn, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { opportunities } from '../../data/opportunities.ts';
import earthImage from '../../assets/nasa-earth.jpg';
import FAQ from '../FAQ/FAQ';
import Testimonials from '../Testimonial/Testimonial';
import './Landing.css';

const Landing: React.FC = () => {
  config.autoAddCss = false;
  const earthRef = useRef<HTMLImageElement | null>(null);

  const technical = opportunities.filter(
  role => role.category === "Technical"
  );

  const nonTechnical = opportunities.filter(
    role => role.category === "Non-Technical"
  );

  const previewRoles = [
    ...technical.slice(0, 2),
    ...nonTechnical.slice(0, 2)
  ];


  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          if (earthRef.current) {
            const offset = Math.min(scrollY * 1.7, 1200);
            const horizontal = scrollY * 0.08;

            earthRef.current.style.transform = `
              translate(${-horizontal}px, ${-offset}px)  
              scale(1.05)
            `;
            // translateY(${scrollY * -1.7}px) -- changed this to keep motion intentional and reduce Earth moving too far on extremely long pages
          }
            ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="landing">
      {/* <nav className="navbar">
        <div className="logo">Odunade Tech</div>
        <ul>
          <li><a href="#features">Features</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><Link to="/explore">Explore</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav> */}

      <header className="hero">
        <div className="hero-image">
          <img 
          ref={earthRef}
          src={earthImage}
          alt="Earth from space" 
          className="hero-earth"
          loading="eager"
          draggable="false"
          />
        </div>
        <div className="hero-content">
          <h1>Remote Opportunities Round The Globe</h1>
          <p>Join thousands creating their future. Sign up for exclusive updates, manage your accounts, and access loan services tailored for underserved communities.</p>
          <div className="stats">
            <div className="stat">
              <h2>10,000+</h2>
              <p>Users Empowered</p>
            </div>
            <div className="stat">
              <h2>500+</h2>
              <p>Opportunities Created</p>
            </div>
            <div className="stat">
              <h2>95%</h2>
              <p>Satisfaction Rate</p>
            </div>
          </div>
          <div className="cta-buttons">
            <Link to="/signup" className="btn primary">Start Your Journey</Link>
            <Link to="/login" className="btn secondary">Access Dashboard</Link>
          </div>
        </div>
        
      </header>


      <section className="opportunities">
        <h2>Available Opportunities</h2>
        <p className="opportunities-subtitle">
          Apply for remote roles open to candidates worldwide.
        </p>

        <div className="opportunity-grid">
          {previewRoles.map(role => (
            <div
              key={role.id}
              className="opportunity-card"
            >
              <h3>{role.title}</h3>
              <span className="meta">{role.location}</span>
              <span className="meta">
                {role.type} · {role.level}
              </span>
              <p>{role.summary}</p>
            </div>
          ))}
        </div>

        <div className="opportunities-cta">
          <Link to="/explore" className="btn primary">
            Explore All Opportunities
          </Link>
        </div>

      </section>


      <section className="features">
        <div className="features-layout">
          {/* LEFT: HEADER */}
          <div className="features-header">
            <h2>Who Odunade Tech Is For</h2>
            <p>
              Built to support individuals and teams participating in the global
              remote economy.
            </p>
          </div>

          {/* RIGHT: CARDS */}
          <div className="features-grid">
            <div className="feature-card featured">
              <FontAwesomeIcon icon={faGlobe} className="feature-icon" />
              <h3>Remote Workers</h3>
              <p>
                Manage your profile, track opportunities, and access tools designed
                for distributed work.
              </p>
            </div>

            <div className="feature-card">
              <FontAwesomeIcon icon={faBriefcase} className="feature-icon" />
              <h3>Freelancers & Contractors</h3>
              <p>
                Receive payments, manage subscriptions, and build financial stability
                while working remotely.
              </p>
            </div>

            <div className="feature-card">
              <FontAwesomeIcon icon={faRocket} className="feature-icon" />
              <h3>Entrepreneurs & Small Teams</h3>
              <p>
                Access funding, manage wallets, and scale operations without borders.
              </p>
            </div>

            <div className="feature-card">
              <FontAwesomeIcon icon={faHeadset} className="feature-icon" />
              <h3>Platform Users</h3>
              <p>
                Get real-time assistance, clear guidance, and ongoing support whenever
                you need it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="trust">
        <div className="trust-layout">
          {/* LEFT */}
          <div className="trust-header">
            <h2>Built to Support Real People, Everywhere</h2>
            <p>
              Odunade Tech is designed with care—for individuals exploring remote
              opportunities and building better futures, wherever they are.
            </p>
          </div>

          {/* RIGHT */}
          <div className="trust-timeline">
             <div className="trust-row">
              <div className="trust-spine">
                <span className="trust-number">01</span>
                <span className="trust-line"></span>
              </div>
              <div className="trust-content">
                <h3>Clear, Honest Opportunities</h3>
                <p>
                  Every opportunity is presented clearly, so you understand what’s
                  required before you commit your time.
                </p>
              </div>
            </div>

            <div className="trust-row">
              <div className="trust-spine">
                <span className="trust-number">02</span>
                <span className="trust-line"></span>
              </div>
              <div className="trust-content">
                <h3>Reviewed Before You See Them</h3>
                <p>
                  Opportunities and platform activities are checked to ensure they are
                  relevant, fair, and useful.
                </p>
              </div>
            </div>

            <div className="trust-row">
              <div className="trust-spine">
                <span className="trust-number">03</span>
                <span className="trust-line"></span>
              </div>
              <div className="trust-content">
                <h3>Access Without Barriers</h3>
                <p>
                  We focus on remote-first access so location doesn’t limit your ability
                  to participate.
                </p>
              </div>
            </div>

            <div className="trust-row">
              <div className="trust-spine">
                <span className="trust-number">04</span>
                <span className="trust-line last"></span>
              </div>
              <div className="trust-content">
                <h3>Your Information Is Respected</h3>
                <p>
                  Personal data and platform activity are handled carefully, with
                  security and privacy in mind.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <FAQ />
      <Testimonials />

      <section className="cta-section">
        <h2>Ready to Transform Your Future?</h2>
        <p>Join our community today and unlock endless possibilities.</p>
        <Link to="/signup" className="btn primary large">Sign Up Now</Link>
      </section>

      {/* <footer className="footer">
      {/* TOP ROW 
      </div><div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">Odunade Tech</div>
          <p>
            Expanding access to remote opportunities and digital services for people
            everywhere.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Platform</h4>
            <a href="#features">Features</a>
            <a href="#opportunities">Opportunities</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div> */

      /* DIVIDER */
      // <div className="footer-divider" />

      /* BOTTOM ROW 
      <div className="footer-bottom">
        <p>© 2025 Odunade Tech Limited. All rights reserved.</p>

        <div className="footer-socials">
          <a href="#" aria-label="Twitter">
            <FontAwesomeIcon icon={faXTwitter} />
          </a>
          <a href="#" aria-label="LinkedIn">
            <FontAwesomeIcon icon={faLinkedinIn} />
          </a>
          <a href="#" aria-label="Facebook">
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
        </div>
      </div>
    </footer> */}

    </div>
  );
};

export default Landing;