import { useRef, useEffect } from 'react'
import { 
  FaFire, 
  FaDatabase, 
  FaGitAlt, 
  FaCode,
  FaMobile,
  FaCloud,
  FaJs,
  FaNode
} from 'react-icons/fa'
import { SiFirebase, SiDart, SiFlutter } from 'react-icons/si'
import './Skills.css'

const Skills = () => {
  const skillsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up')
            // Animate skill bars
            const skillBars = entry.target.querySelectorAll('.skill-bar-fill')
            skillBars.forEach((bar) => {
              const width = bar.getAttribute('data-width')
              setTimeout(() => {
                bar.style.width = width
              }, 200)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (skillsRef.current) {
      observer.observe(skillsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: 'Core Technologies',
      skills: [
        { name: 'Flutter', icon: <SiFlutter />, level: 95, color: '#02569B' },
        { name: 'Dart', icon: <SiDart />, level: 95, color: '#0175C2' },
        { name: 'Firebase', icon: <SiFirebase />, level: 90, color: '#FFA000' },
      ]
    },
    {
      title: 'State Management',
      skills: [
        { name: 'GetX', icon: <FaCode />, level: 95, color: '#13B9FD' },
        { name: 'Provider', icon: <FaCode />, level: 90, color: '#4ECDC4' },
        { name: 'Riverpod', icon: <FaCode />, level: 85, color: '#6C5CE7' },
      ]
    },
    {
      title: 'Architecture & Backend',
      skills: [
        { name: 'Clean Architecture', icon: <FaCode />, level: 95, color: '#6C5CE7' },
        { name: 'REST APIs', icon: <FaCode />, level: 95, color: '#E1306C' },
        { name: 'WebSockets', icon: <FaCode />, level: 90, color: '#68A063' },
      ]
    },
    {
      title: 'Tools & Databases',
      skills: [
        { name: 'Git/GitHub', icon: <FaGitAlt />, level: 95, color: '#F05032' },
        { name: 'Hive/Sqflite', icon: <FaDatabase />, level: 90, color: '#FF6B6B' },
        { name: 'Google Maps', icon: <FaCode />, level: 95, color: '#4ECDC4' },
      ]
    }
  ]

  const otherSkills = [
    { name: 'MVC Pattern', icon: <FaCode /> },
    { name: 'Repository Pattern', icon: <FaCode /> },
    { name: 'FCM Notifications', icon: <FaMobile /> },
    { name: 'Deep Linking', icon: <FaMobile /> },
    { name: 'Performance Optimization', icon: <FaCode /> },
  ]

  return (
    <section id="skills" className="skills section" ref={skillsRef}>
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-content">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-info">
                        <span className="skill-icon" style={{ color: skill.color }}>
                          {skill.icon}
                        </span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-bar-fill" 
                        data-width={`${skill.level}%`}
                        style={{ backgroundColor: skill.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="other-skills">
          <h3 className="other-skills-title">Also Familiar With</h3>
          <div className="other-skills-grid">
            {otherSkills.map((skill, index) => (
              <div key={index} className="other-skill-item">
                <span className="other-skill-icon">{skill.icon}</span>
                <span className="other-skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

