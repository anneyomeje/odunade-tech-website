import React from 'react';
// import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter } from '@fortawesome/free-brands-svg-icons/faXTwitter';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faFacebookF } from '@fortawesome/free-brands-svg-icons/faFacebookF';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
          {/* TOP ROW */}
          <div className="footer-top">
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
          </div>
    
          {/* DIVIDER */}
          <div className="footer-divider" />
    
          {/* BOTTOM ROW */}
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
        </footer>
  );
};

export default Footer;