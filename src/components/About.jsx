import React from 'react'
import './About.css'

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <h2 className="section-title">About System76</h2>
        
        <div className="about-content">
          <div className="about-image">
            <img 
              src="https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/manufacturing-sectioncontent-thelio-building.png?t=1722004652" 
              alt="Engineers design linux desktop prototype" 
            />
          </div>
          
          <div className="about-text">
            <h3>Built for User Freedom</h3>
            <p>
              Pop!_OS is engineered and designed in-house by System76, the US computer manufacturer. 
              From our factory in Colorado, we craft open source software, repairable computers, 
              and airtight firmware—with the aim of empowering users' ambitions on the best-quality 
              product we can muster.
            </p>
            <a href="#mission" className="btn btn-primary">Our Mission</a>
          </div>
        </div>
        
        <div className="testimonials">
          <h3 className="testimonials-title">Testimonials</h3>
          <p className="testimonials-subtitle">Proud Advocates for Open Source</p>
          
          <div className="testimonials-grid">
            <div className="testimonial">
              <blockquote>
                "Pop!_OS has completely transformed my development workflow. The seamless integration 
                of tools and the intuitive interface make it a joy to work with every day."
              </blockquote>
              <cite>- Sarah Chen, Software Developer</cite>
            </div>
            
            <div className="testimonial">
              <blockquote>
                "As a creative professional, I need an OS that doesn't get in my way. Pop!_OS 
                delivers exactly that - powerful, stable, and beautifully designed."
              </blockquote>
              <cite>- Marcus Rodriguez, Digital Artist</cite>
            </div>
            
            <div className="testimonial">
              <blockquote>
                "The gaming performance on Pop!_OS is incredible. Steam integration is flawless, 
                and I can run all my favorite titles without any issues."
              </blockquote>
              <cite>- Alex Thompson, Gaming Enthusiast</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About