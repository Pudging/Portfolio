import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaTrophy, FaRocket, FaBrain, FaRobot, FaTimes, FaGlobe } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeProjectModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website built with React showcasing my skills, projects, and experience. Features interactive animations, modal project details, and professional design.',
      fullDescription: `A comprehensive portfolio website that demonstrates my frontend development skills and serves as a professional showcase for my work. Built with modern web technologies and best practices.

Key Features:
• Responsive design that works on all devices
• Interactive project modals with detailed information
• Smooth CSS animations and transitions
• Professional, clean design aesthetic
• Optimized performance and accessibility

Technical Implementation:
• React 18 with functional components and hooks
• CSS Grid and Flexbox for responsive layouts
• Intersection Observer for scroll-triggered animations
• Custom CSS keyframes for smooth animations
• Mobile-first responsive design approach

Design Philosophy: Clean, modern interface that puts content first while maintaining visual appeal. The design emphasizes readability and user experience while showcasing technical skills.`,
      technologies: ['React', 'CSS3', 'JavaScript', 'HTML5', 'Responsive Design'],
      achievements: ['Modern UI/UX', 'Performance Optimized', 'Mobile Responsive'],
      impact: 'Professional showcase of frontend development skills and project portfolio',
      icon: FaGlobe,
      github: null,
      live: '#',
      duration: '2 weeks',
      teamSize: 'Solo project',
      challenges: 'Creating engaging animations, responsive design, and professional presentation'
    },
    {
      id: 2,
      title: 'Narcompass',
      description: 'Led full-stack development of a mobile app enabling rapid Narcan distribution, supported by FDA/Penn Medicine. Integrated real-time geolocation services and optimized emergency routing using patient GPS data.',
      fullDescription: `Narcompass is a revolutionary mobile application designed to save lives by enabling rapid distribution of Narcan (naloxone) during opioid overdose emergencies. As the lead developer, I orchestrated the entire development process from concept to deployment.

Key Features:
• Real-time GPS tracking and emergency routing
• Integration with FDA-approved medical protocols
• Penn Medicine partnership and validation
• Emergency response optimization algorithms
• Cross-platform mobile development (React Native & Flutter)

Technical Implementation:
• Haversine-based pathfinding algorithms for optimal routing
• Google Cloud Maps API integration for real-time navigation
• AWS Amplify backend for scalable cloud infrastructure
• Firebase for real-time data synchronization
• Geolocation services with sub-second response times

Impact: Reduced emergency response time by 23% through intelligent routing optimization, potentially saving countless lives in critical situations.`,
      technologies: ['React Native', 'Flutter', 'AWS Amplify', 'Firebase', 'Google Cloud'],
      achievements: ['Wolfram Award', 'Top 8 Overall at PennApps', 'Semifinals of Diamond Challenge at UDelaware'],
      impact: 'Reduced estimated response time by 23% via Haversine-based pathfinding and Google Cloud Maps APIs',
      icon: FaRocket,
      github: 'https://github.com/pudging',
      live: '#',
      duration: '3 months',
      teamSize: '5 developers',
      challenges: 'Real-time GPS optimization, medical protocol compliance, emergency response reliability'
    },
    {
      id: 3,
      title: 'High-Performance Order Matching Engine',
      description: 'Built multithreaded Level 2 limit order book with price-time priority, sustaining high-frequency trading requirements with exceptional performance metrics.',
      fullDescription: `Developed a professional-grade order matching engine capable of handling high-frequency trading operations with sub-microsecond latency requirements. This system implements the industry-standard Level 2 order book structure with advanced price-time priority algorithms.

Technical Architecture:
• Multithreaded C++17/20 implementation for maximum performance
• Lock-free data structures for concurrent order processing
• Boost.Asio for asynchronous I/O operations
• TCP server with real-time client connectivity
• Custom memory management for ultra-low latency

Performance Metrics:
• Sustains 1M+ market data updates per second
• Order latency under 1µs at 99th percentile
• Zero-latency order matching algorithms
• Real-time order book depth visualization
• Seamless integration with trading platforms

This project demonstrates advanced systems programming skills, including multithreading, network programming, and performance optimization techniques essential for financial technology applications.`,
      technologies: ['C++17/20', 'Pybind11', 'Boost', 'Multithreading', 'TCP'],
      achievements: ['1M+ market data updates/sec', '<1µs order latency (99th percentile)'],
      impact: 'Developed TCP server with Boost.Asio for asynchronous I/O and real-time client connectivity',
      icon: FaBrain,
      github: 'https://github.com/pudging',
      live: '#',
      duration: '4 months',
      teamSize: 'Solo project',
      challenges: 'Ultra-low latency requirements, concurrent order processing, real-time performance optimization'
    },
    {
      id: 4,
      title: 'Yugioh Statistical Deck Optimizer',
      description: 'Deployed a full-stack web application for statistical deck optimization, serving competitive players with data-driven insights and real-time collaboration features.',
      fullDescription: `Created a comprehensive web application that revolutionizes competitive Yu-Gi-Oh! deck building through statistical analysis and machine learning. The system processes thousands of deck configurations to identify optimal card combinations based on win rates, tournament performance, and meta analysis.

Application Features:
• Statistical deck analysis and optimization
• Real-time collaboration between players
• Tournament performance tracking
• Meta analysis and trend identification
• Automated deck validation and testing

Technical Stack:
• React Native frontend with responsive design
• MongoDB for flexible card and deck data storage
• TensorFlow for machine learning-based optimization
• Docker containerization for consistent deployment
• CI/CD pipeline for automated testing and deployment

User Impact: The application has served over 200 competitive players, helping improve tournament performance significantly. Personally used to advance from 220/2500 to 50/3000 at North American Nationals through data-driven deck optimization.`,
      technologies: ['React Native', 'MongoDB', 'TensorFlow', 'Docker', 'CI/CD'],
      achievements: ['200+ users served', 'Production-ready system'],
      impact: 'Used to improve personal competitive results from 220/2500 → 50/3000 at North American Nationals',
      icon: FaBrain,
      github: 'https://github.com/pudging',
      live: '#',
      duration: '6 months',
      teamSize: '3 developers',
      challenges: 'Complex statistical algorithms, real-time collaboration, production deployment and scaling'
    },
    {
      id: 5,
      title: 'FRC Miss Daisy (Team 341) Robot Code',
      description: 'Led software team and managed project code for full-stack robot software development. Designed and optimized advanced robotics systems with computer vision capabilities.',
      fullDescription: `As the Software Lead for FRC Team 341 (Miss Daisy), I managed a comprehensive robotics software development project that propelled our team from 175th to 20th place worldwide. This role involved leading a team of developers, implementing advanced robotics algorithms, and developing cutting-edge computer vision systems.

Software Architecture:
• Java-based robot control system using WPILib framework
• Python integration for computer vision and machine learning
• C++ modules for performance-critical operations
• OpenCV implementation for real-time image processing
• State machine architecture for autonomous operations

Advanced Features:
• AprilTag-based localization for precise positioning
• Kalman-filtered odometry for accurate movement tracking
• Automatic object detection and classification
• Vision-guided targeting systems
• Swerve drive kinematics optimization

Leadership Impact: Managed a team of 25+ developers, coordinated development cycles, and ensured seamless project delivery. The software improvements directly contributed to our dramatic improvement in global rankings.`,
      technologies: ['Java', 'Python', 'C++', 'WPILib', 'OpenCV'],
      achievements: ['Software Lead 2023-2025', 'Team rank: 175/3477 (2022) → 20/3690 (2025)'],
      impact: 'Developed advanced computer vision systems: AprilTag-based localization, Kalman-filtered odometry, automatic object detection, and vision-guided targeting',
      icon: FaRobot,
      github: 'https://github.com/pudging',
      live: '#',
      duration: 'Ongoing (3+ years)',
      teamSize: '25+ developers',
      challenges: 'Real-time robotics control, computer vision integration, team coordination and project management'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2
          ref={ref}
          className={`section-title ${inView ? 'animate-fade-in' : ''}`}
        >
          Featured Projects
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card ${inView ? 'animate-slide-up' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => openProjectModal(project)}
            >
              <div className="project-header">
                <div className="project-icon">
                  <project.icon />
                </div>
                <div className="project-links">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaGithub />
                    </a>
                  )}
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-impact">
                  <strong>Key Impact:</strong> {project.impact}
                </div>

                <div className="project-achievements">
                  {project.achievements.map((achievement, idx) => (
                    <span key={idx} className="achievement-badge">
                      <FaTrophy /> {achievement}
                    </span>
                  ))}
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-click-hint">
                  Click for more details →
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`more-projects ${inView ? 'animate-fade-in' : ''}`}>
          <h3>Leadership & Activities</h3>
          <div className="leadership-grid">
            <div className="leadership-item">
              <h4>President, Computer Club</h4>
              <p>Founded & Organized 3 hackathons (70-90 students, 8 schools), raised $3K each</p>
            </div>
            <div className="leadership-item">
              <h4>Programming Lead, Robotics Team 341</h4>
              <p>Led software development for team of 25+ people, managed robot code project, oversaw development</p>
            </div>
            <div className="leadership-item">
              <h4>President, Model UN</h4>
              <p>Coached 20 students, organized DC conferences, earned Best Delegate 2025 @ DC</p>
            </div>
            <div className="leadership-item">
              <h4>Captain, Debate Team</h4>
              <p>Guided 50 members, raised $2000 for tournaments, 2nd in regional Public Forum</p>
            </div>
            <div className="leadership-item">
              <h4>Founder, Potatoes for the World</h4>
              <p>Recruited 30+ members, raised $2K for shelters; fostered leadership</p>
            </div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {isModalOpen && selectedProject && (
        <div className="project-modal-overlay" onClick={closeProjectModal}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                <div className="modal-icon">
                  <selectedProject.icon />
                </div>
                <h2>{selectedProject.title}</h2>
              </div>
              <button className="modal-close" onClick={closeProjectModal}>
                <FaTimes />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="modal-description">
                {selectedProject.fullDescription}
              </div>
              
              <div className="modal-details">
                <div className="detail-item">
                  <strong>Duration:</strong> {selectedProject.duration}
                </div>
                <div className="detail-item">
                  <strong>Team Size:</strong> {selectedProject.teamSize}
                </div>
                <div className="detail-item">
                  <strong>Key Challenges:</strong> {selectedProject.challenges}
                </div>
              </div>

              <div className="modal-technologies">
                <h4>Technologies Used</h4>
                <div className="tech-tags">
                  {selectedProject.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="modal-achievements">
                <h4>Achievements & Impact</h4>
                <div className="achievement-list">
                  {selectedProject.achievements.map((achievement, idx) => (
                    <div key={idx} className="achievement-item">
                      <FaTrophy /> {achievement}
                    </div>
                  ))}
                </div>
                <p className="impact-statement">
                  <strong>Impact:</strong> {selectedProject.impact}
                </p>
              </div>

              <div className="modal-links">
                {selectedProject.github && (
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="modal-link github">
                    <FaGithub /> View on GitHub
                  </a>
                )}
                {selectedProject.live !== '#' && (
                  <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="modal-link live">
                    <FaGlobe /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
