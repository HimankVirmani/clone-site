import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/pop-hero-xl-night.jpg?t=1739308230" 
          alt="Pop!_OS Desktop" 
          className="hero-bg-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Pop!_OS
          </h1>
          <p className="hero-subtitle">
            Unleash your potential on Pop!_OS: an operating system for STEM and creative professionals.
          </p>
          <div className="hero-actions">
            <a href="#download" className="btn btn-primary hero-btn">
              Download Pop!_OS
            </a>
            <a href="#learn-more" className="btn btn-secondary hero-btn">
              Learn More
            </a>
          </div>
        </div>
      </div>
      
      <div className="cosmic-announcement">
        <div className="container">
          <div className="announcement-content">
            <h2>Pop!_OS Is Evolving</h2>
            <p>COSMIC, our budding desktop environment, brings new features, refinements, core apps, stability, security, and performance to Pop!_OS users everywhere.</p>
            <a href="#cosmic" className="btn btn-primary">Learn more about COSMIC</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero