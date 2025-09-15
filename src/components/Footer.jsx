import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Unleash Your Potential</h2>
            <p>Pop!_OS is free to download, and freeing to use. Get started with this powerful OS and take to the stars.</p>
            <div className="cta-actions">
              <div className="cta-item">
                <div className="cta-icon">📚</div>
                <h3>Pop Docs</h3>
                <p>Documentation and guides</p>
              </div>
              <div className="cta-item">
                <div className="cta-icon">💬</div>
                <h3>Pop! Chat</h3>
                <p>Community support</p>
              </div>
              <div className="cta-item">
                <div className="cta-icon">🔧</div>
                <h3>GitHub</h3>
                <p>Open source development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="brand-logo">
                <span className="brand-text">Pop!_OS</span>
              </div>
              <p>An operating system for STEM and creative professionals.</p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4>Product</h4>
                <ul>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#cosmic">COSMIC</a></li>
                  <li><a href="#download">Download</a></li>
                  <li><a href="#support">Support</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4>Hardware</h4>
                <ul>
                  <li><a href="#laptops">Laptops</a></li>
                  <li><a href="#desktops">Desktops</a></li>
                  <li><a href="#workstations">Workstations</a></li>
                  <li><a href="#keyboards">Keyboards</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="#about">About System76</a></li>
                  <li><a href="#mission">Our Mission</a></li>
                  <li><a href="#careers">Careers</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4>Community</h4>
                <ul>
                  <li><a href="#github">GitHub</a></li>
                  <li><a href="#chat">Chat</a></li>
                  <li><a href="#forums">Forums</a></li>
                  <li><a href="#reddit">Reddit</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 System76. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer