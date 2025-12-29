import { useRef, useEffect, useState } from 'react'
import { FaGithub, FaExternalLinkAlt, FaMobile, FaGlobe } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projectsRef = useRef(null)
  const [filter, setFilter] = useState('all')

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

    if (projectsRef.current) {
      observer.observe(projectsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      id: 1,
      title: 'FoodPapa Platform',
      description: 'Complete multi-role food delivery ecosystem with User, Rider & Restaurant apps. Implemented real-time rider tracking using Google Maps, WebSockets (Laravel Pusher) for instant order updates, and push notifications with contextual deep linking.',
      image: '🍔',
      imageUrl: '/images/foodpapa-logo.png',
      useImage: true,
      tags: ['Flutter', 'GetX', 'Google Maps', 'WebSockets', 'Firebase'],
      category: 'mobile',
      github: 'https://github.com/Azharjamali',
      demo: 'https://play.google.com/store/apps/details?id=com.foodpapauser.app',
      featured: true,
      apps: [
        { name: 'User App', url: 'https://play.google.com/store/apps/details?id=com.foodpapauser.app' },
        { name: 'Rider App', url: 'https://play.google.com/store/apps/details?id=com.paparider.app' },
        { name: 'Restaurant App', url: 'https://play.google.com/store/apps/details?id=com.foodpaparestaurant.app' }
      ]
    },
    {
      id: 2,
      title: 'Badar Expo - Event Management',
      description: 'Event management app with complex Figma designs converted to production-ready Flutter UI. Features event listings, ticket downloads, exhibitor management, and advanced search filters.',
      image: '🎫',
      tags: ['Flutter', 'GetX', 'MVC', 'Figma', 'REST APIs'],
      category: 'mobile',
      github: 'https://github.com/Azharjamali',
      demo: 'https://play.google.com/store/apps/details?id=com.badarexpo.app',
      featured: true
    },
    {
      id: 3,
      title: 'HealthKeys - Healthcare & Fitness',
      description: 'Healthcare and fitness app with intuitive UI for activity tracking, calorie monitoring, and workout planning. Integrated third-party APIs for nutrition and exercise data with secure authentication.',
      image: '💪',
      tags: ['Flutter', 'Health API', 'Authentication', 'Third-party APIs'],
      category: 'mobile',
      github: 'https://github.com/Azharjamali',
      demo: '#',
      featured: true
    },
    {
      id: 4,
      title: 'COVID-19 Tracker App',
      description: 'Real-time COVID-19 statistics app using REST APIs. Displays country-wise and global data with clean, intuitive UI for tracking pandemic statistics.',
      image: '🦠',
      tags: ['Flutter', 'REST APIs', 'Data Visualization', 'Real-time Updates'],
      category: 'mobile',
      github: 'https://github.com/Azharjamali',
      demo: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Labour Hut - Services Marketplace',
      description: 'Services-based platform with custom card widgets and role-based flows. Integrated Google Sign-In and multiple authentication methods with close backend collaboration.',
      image: '🔧',
      tags: ['Flutter', 'Google Sign-In', 'Role-based Access', 'Custom UI'],
      category: 'mobile',
      github: 'https://github.com/Azharjamali',
      demo: '#',
      featured: false
    }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="projects section" ref={projectsRef}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            <FaMobile /> Mobile Apps
          </button>
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className={`project-card ${project.featured ? 'featured' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className={`project-image ${project.useImage && project.imageUrl ? 'has-logo' : ''}`}
              >
                {project.useImage && project.imageUrl ? (
                  <>
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="project-logo"
                      onError={(e) => {
                        // Fallback to emoji if image fails to load
                        e.target.style.display = 'none';
                        const emojiFallback = e.target.parentElement.querySelector('.project-emoji');
                        if (emojiFallback) {
                          emojiFallback.style.display = 'flex';
                        }
                        e.target.parentElement.classList.remove('has-logo');
                      }}
                    />
                    <div 
                      className="project-emoji" 
                      style={{ display: 'none' }}
                    >
                      {project.image}
                    </div>
                  </>
                ) : (
                  <div className="project-emoji">
                    {project.image}
                  </div>
                )}
                <div className="project-overlay">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label="Demo"
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

