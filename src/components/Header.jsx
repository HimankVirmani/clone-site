import React, { useState } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="nav-brand">
            <img src="/pop-logo.svg" alt="Pop!_OS" className="logo" />
            <span className="brand-text">Pop!_OS</span>
          </div>
          
          <div className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
            <ul className="nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#hardware">Hardware</a></li>
              <li><a href="#cosmic">COSMIC</a></li>
              <li><a href="#support">Support</a></li>
              <li><a href="#about">About</a></li>
            </ul>
            <div className="nav-actions">
              <a href="#download" className="btn btn-primary">Download</a>
            </div>
          </div>
          
          <button 
            className="nav-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header