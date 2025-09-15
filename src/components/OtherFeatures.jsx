import React from 'react'
import './OtherFeatures.css'

const OtherFeatures = () => {
  const otherFeatures = [
    {
      title: "Hybrid Graphics",
      description: "Set phasers to stunning performance. Toggle between battery-saving and high-powered graphics, or launch individual apps on GPU power.",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/hybrid-graphics-pop.jpg?t=1740592366"
    },
    {
      title: "Gaming",
      description: "Steam, Lutris, and GameHub create an incredible gaming experience in selection and performance. Let your game library roam free on one OS.",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/gaming-pop.jpg?t=1740592418"
    },
    {
      title: "Do Not Disturb",
      description: "Get rid of any and all notifications for however long you like. Cast out ye heathens, for there is many a work to be done!",
      image: "https://cdn11.bigcommerce.com/s-pywjnxrcr2/images/stencil/original/image-manager/dnd-pop.jpg?t=1740593051"
    }
  ]

  return (
    <section className="other-features section">
      <div className="container">
        <h2 className="section-title">Other Features</h2>
        
        <div className="other-features-grid">
          {otherFeatures.map((feature, index) => (
            <div key={index} className="other-feature-card">
              <div className="other-feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <div className="other-feature-image">
                <img src={feature.image} alt={feature.title} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OtherFeatures