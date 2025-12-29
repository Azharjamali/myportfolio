import { useEffect, useRef } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">
              <span className="gradient-text">Azhar Ali Jamali</span>
            </h1>
            <h2 className="hero-title">Senior Flutter Developer</h2>
            <p className="hero-description">
              Senior Flutter Developer with 4+ years of professional experience designing, 
              developing, and deploying high-performance mobile applications for Android and iOS. 
              Specialized in scalable architectures, real-time systems, Firebase, maps, and animations.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">
                Get In Touch
              </a>
              <a href="#projects" className="btn btn-secondary">
                View My Work
              </a>
            </div>
            <div className="hero-social">
              <a href="https://github.com/Azharjamali" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/azhar-jamali-a2342620a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:balochazhar85@gmail.com" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-photo-container">
              <div className="hero-photo-wrapper">
                <img 
                  src="/images/azhar-photo.png" 
                  alt="Azhar Ali Jamali - Senior Flutter Developer" 
                  className="hero-photo"
                  onError={(e) => {
                    // Fallback if image not found
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="hero-photo-fallback" style={{ display: 'none' }}>
                  <div className="flutter-logo">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                      <path d="M100 0L0 100L100 200L200 100L100 0Z" fill="#02569B"/>
                      <path d="M100 50L50 100L100 150L150 100L100 50Z" fill="#13B9FD"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="hero-photo-decoration"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  )
}

export default Hero

