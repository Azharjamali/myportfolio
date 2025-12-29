import { useRef, useEffect } from 'react'
import './About.css'

const About = () => {
  const aboutRef = useRef(null)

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

    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about section" ref={aboutRef}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I'm a <strong>Senior Flutter Developer</strong> with 4+ years of professional experience 
              designing, developing, and deploying high-performance mobile applications for Android and iOS. 
              Specialized in scalable architectures (Clean Architecture, MVC, Repository Pattern), 
              real-time systems, Firebase, maps, and animations.
            </p>
            <p>
              Proven ability to lead modules, mentor junior developers, and deliver production-grade apps 
              used by thousands of users. Strong communicator with hands-on experience collaborating 
              with cross-functional and remote teams. I've worked on various projects ranging from 
              food delivery platforms to healthcare apps, always focusing on clean code, best practices, 
              and user-centric design.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <div>
                  <h3>Performance First</h3>
                  <p>Optimized apps with smooth animations and fast load times</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🎨</div>
                <div>
                  <h3>Beautiful UI/UX</h3>
                  <p>Creating intuitive and visually appealing interfaces</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">📱</div>
                <div>
                  <h3>Cross-Platform</h3>
                  <p>Single codebase for iOS and Android platforms</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🔧</div>
                <div>
                  <h3>Clean Code</h3>
                  <p>Maintainable and scalable architecture patterns</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">4+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">Apps Published</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Key Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

