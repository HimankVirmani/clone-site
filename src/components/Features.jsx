import React from 'react'
import './Features.css'

const Features = () => {
  const features = [
    {
      title: "Workflow",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/workflowrr.png?t=1741215480",
      description: "Pop!_OS is designed for fast navigation, easy workspace organization, and fluid, convenient workflow. Your operating system should encourage discovery, not obstruct it.",
      link: "/pop/workflow/"
    },
    {
      title: "Compatibility",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/compatibilityr.png?t=1741215688",
      description: "Develop software out of the box with a vast array of libraries and tools at your disposal. Pop!_OS uses APT and Flatpak package management, meaning it's easy to install, remove, and update all software on the OS.",
      link: "/pop/compatibility"
    },
    {
      title: "Keep Your Computer Secure",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/security.png?t=1741216101",
      description: "Built with security at its core. Full-disk encryption comes standard, keeping your data safe from unauthorized access. You're in control of system updates, installing them on your schedule to minimize disruptions.",
      link: "/pop/security"
    },
    {
      title: "Customization",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/hyper-customization.png?t=1741216245",
      description: "Get comfy with an extensive, easy-to-find list of preferences. Set dock orientation, window tiling, Super navigation, keyboard layout and shortcuts, privacy controls, and more. Your computer, your tool, your way. YOURS.",
      link: "/pop/customization"
    }
  ]

  return (
    <section className="features section" id="features">
      <div className="container">
        <div className="features-intro">
          <h2 className="section-title">WHY POP!_OS?</h2>
          <p className="features-subtitle">Meet Pop!_OS</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-image">
                <img src={feature.image} alt={feature.title} />
              </div>
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href={feature.link} className="feature-link">
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features