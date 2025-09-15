import React from 'react'
import './Hardware.css'

const Hardware = () => {
  const hardwareCategories = [
    {
      title: "Laptops",
      description: "High-performance laptops designed to harmonize with their software while tightening security.",
      icon: "💻",
      link: "#laptops"
    },
    {
      title: "Desktops",
      description: "Powerful, quiet handcrafted desktops designed for tinkering and engineered for max performance.",
      icon: "🖥️",
      link: "#desktops"
    },
    {
      title: "Workstations",
      description: "Computers designed for intense tasks, offering robust performance and open-source adaptability.",
      icon: "⚡",
      link: "#workstations"
    },
    {
      title: "Keyboards",
      description: "Handcrafted mechanical keyboards designed by keyboard enthusiasts for typing at warp speed.",
      icon: "⌨️",
      link: "#keyboards"
    }
  ]

  return (
    <section className="hardware section" id="hardware">
      <div className="container">
        <div className="hardware-intro">
          <h2 className="section-title">THE COMPLETE EXPERIENCE</h2>
          <h3 className="hardware-subtitle">Hardware Made For Pop!_OS</h3>
        </div>
        
        <div className="hardware-grid">
          {hardwareCategories.map((category, index) => (
            <div key={index} className="hardware-card">
              <div className="hardware-icon">
                <span>{category.icon}</span>
              </div>
              <div className="hardware-content">
                <h4>{category.title}</h4>
                <p>{category.description}</p>
                <a href={category.link} className="hardware-link">
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="hardware-showcase">
          <div className="showcase-content">
            <h3>Ready to Experience Pop!_OS?</h3>
            <p>Get the complete Pop!_OS experience with hardware specifically designed and optimized for this powerful operating system.</p>
            <div className="showcase-actions">
              <a href="#shop" className="btn btn-primary">Shop Hardware</a>
              <a href="#compare" className="btn btn-secondary">Compare Models</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hardware