import { useRef, useEffect } from 'react'
import { FaBriefcase, FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const experienceRef = useRef(null)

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

    if (experienceRef.current) {
      observer.observe(experienceRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      type: 'work',
      title: 'Senior Flutter Developer',
      company: 'Shiekhani Group',
      location: 'Karachi, Pakistan',
      period: 'April 2025 – Present',
      description: [
        'Leading Flutter development for large-scale, role-based production applications',
        'Designed and implemented real-time order tracking using Google Maps and WebSockets (Laravel Pusher)',
        'Architected apps using Clean Architecture & Repository Pattern for long-term scalability',
        'Built complex UI components including expandable bottom sheets, custom dialogs, and rich animations',
        'Implemented advanced FCM push notifications with deep linking and role-based navigation',
        'Optimized app performance, reduced rebuilds, and improved startup time',
        'Mentored junior developers and performed code reviews to enforce best practices'
      ]
    },
    {
      type: 'work',
      title: 'Flutter Developer',
      company: 'MirhaSoft Pvt Ltd',
      location: 'Karachi, Pakistan',
      period: 'June 2024 – April 2025',
      description: [
        'Developed and maintained multiple Flutter applications from planning to Play Store deployment',
        'Integrated RESTful APIs and Firebase services for scalable backend communication',
        'Converted Figma/UI designs into pixel-perfect, responsive Flutter layouts',
        'Collaborated closely with backend teams and clients to finalize requirements',
        'Improved application stability through structured state management and clean code practices'
      ]
    },
    {
      type: 'work',
      title: 'Flutter Developer',
      company: 'Freelance / Contract',
      location: 'Remote',
      period: '2022 – 2024',
      description: [
        'Delivered end-to-end Flutter solutions for startups and small businesses',
        'Built healthcare, logistics, and event-management applications',
        'Implemented authentication (email, Google, role-based access) and secure data handling',
        'Published and maintained multiple apps on Google Play Store'
      ]
    }
  ]

  const education = [
    {
      type: 'education',
      title: 'Bachelor of Science in Information Technology',
      company: 'Quaid-e-Awam University of Engineering, Science & Technology',
      location: 'Nawabshah, Pakistan',
      period: 'Graduated: October 2022',
      description: [
        'GPA: 3.22 / 4.0',
        'Technical Team Member, TechnoMind-2k19 (Mega university tech event with 14+ competitions)',
        'Relevant coursework: Software Engineering, Data Structures, Algorithms, Mobile Development'
      ]
    }
  ]

  return (
    <section id="experience" className="experience section" ref={experienceRef}>
      <div className="container">
        <h2 className="section-title">Experience & Education</h2>
        <div className="experience-content">
          <div className="experience-section">
            <div className="section-header">
              <div className="section-icon-wrapper work">
                <FaBriefcase className="section-icon" />
              </div>
              <h3>Work Experience</h3>
            </div>
            <div className="experience-cards">
              {experiences.map((exp, index) => {
                const isCurrent = exp.period.includes('Present');
                return (
                  <div 
                    key={index} 
                    className={`experience-card ${isCurrent ? 'current-job' : ''}`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="card-timeline-indicator">
                      <div className="timeline-dot"></div>
                      {index < experiences.length - 1 && <div className="timeline-line"></div>}
                    </div>
                    <div className="card-content-wrapper">
                      <div className="card-header">
                        <div className="card-header-left">
                          <div className="card-icon work-icon">
                            <FaBriefcase />
                          </div>
                          <div className="card-title-group">
                            <h4 className="card-title">{exp.title}</h4>
                            <div className="card-company">
                              <strong>{exp.company}</strong>
                            </div>
                          </div>
                        </div>
                        {isCurrent && (
                          <div className="current-badge">
                            <FaCheckCircle /> Current
                          </div>
                        )}
                      </div>
                      <div className="card-body">
                        <div className="card-meta-info">
                          <div className="meta-item">
                            <FaCalendarAlt className="meta-icon" />
                            <span className="meta-label">Duration</span>
                            <span className="meta-value">{exp.period}</span>
                          </div>
                          <div className="meta-item">
                            <FaMapMarkerAlt className="meta-icon" />
                            <span className="meta-label">Location</span>
                            <span className="meta-value">{exp.location}</span>
                          </div>
                        </div>
                        <div className="card-divider"></div>
                        <div className="card-achievements">
                          <h5 className="achievements-title">Key Achievements</h5>
                          <ul className="card-description">
                            {exp.description.map((item, itemIndex) => (
                              <li key={itemIndex}>
                                <span className="bullet"></span>
                                <span className="achievement-text">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="experience-section">
            <div className="section-header">
              <div className="section-icon-wrapper education">
                <FaGraduationCap className="section-icon" />
              </div>
              <h3>Education</h3>
            </div>
            <div className="experience-cards">
              {education.map((edu, index) => (
                <div 
                  key={index} 
                  className="experience-card education-card"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="card-timeline-indicator">
                    <div className="timeline-dot education-dot"></div>
                  </div>
                  <div className="card-content-wrapper">
                    <div className="card-header">
                      <div className="card-header-left">
                        <div className="card-icon education-icon">
                          <FaGraduationCap />
                        </div>
                        <div className="card-title-group">
                          <h4 className="card-title">{edu.title}</h4>
                          <div className="card-company">
                            <strong>{edu.company}</strong>
                          </div>
                        </div>
                      </div>
                      <div className="education-badge">Education</div>
                    </div>
                    <div className="card-body">
                      <div className="card-meta-info">
                        <div className="meta-item">
                          <FaCalendarAlt className="meta-icon" />
                          <span className="meta-label">Graduated</span>
                          <span className="meta-value">{edu.period}</span>
                        </div>
                        <div className="meta-item">
                          <FaMapMarkerAlt className="meta-icon" />
                          <span className="meta-label">Location</span>
                          <span className="meta-value">{edu.location}</span>
                        </div>
                      </div>
                      <div className="card-divider"></div>
                      <div className="card-achievements">
                        <h5 className="achievements-title">Details</h5>
                        <ul className="card-description">
                          {edu.description.map((item, itemIndex) => (
                            <li key={itemIndex}>
                              <span className="bullet"></span>
                              <span className="achievement-text">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

