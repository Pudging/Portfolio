import React from 'react';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const stats = [
    { number: 4.0, label: 'GPA', suffix: '' },
    { number: 2027, label: 'Graduation', suffix: '' },
    { number: 30, label: 'Students Taught', suffix: '+' },
    { number: 8, label: 'Projects Built', suffix: '+' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2
          ref={ref}
          className={`section-title ${inView ? 'animate-fade-in' : ''}`}
        >
          About Me
        </h2>
        
        <div className="about-content">
          <div className={`about-text ${inView ? 'animate-slide-left' : ''}`}>
            <div className="profile-card">
              <h3>Kevin Ketong Gao</h3>
              <p className="title">Computer Science Student & Developer</p>
              <p className="location">Atlanta, GA • Permanent Resident</p>
              
              <div className="contact-info">
                <p><strong>Email:</strong> kgao67@gatech.edu</p>
                <p><strong>GitHub:</strong> github.com/pudging</p>
                <p><strong>LinkedIn:</strong> linkedin.com/in/kevin-gao-ba73a328/</p>
              </div>
            </div>

            <div className="bio">
              <p>
                I'm a passionate Computer Science student at Georgia Institute of Technology with a 4.0 GPA, 
                specializing in software engineering, artificial intelligence, and systems programming. 
                I love building impactful solutions that solve real-world problems.
              </p>
              
              <p>
                With experience in full-stack development, AI/ML research, and robotics programming, 
                I've led teams, organized hackathons, and developed applications used by hundreds of users. 
                I'm always eager to learn new technologies and take on challenging projects.
              </p>
            </div>
          </div>

          <div className={`about-stats ${inView ? 'animate-slide-right' : ''}`}>
            <h3>Quick Stats</h3>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`stat-item ${inView ? 'animate-scale-in' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="stat-number">
                    {stat.number}{stat.suffix}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="education">
              <h4>Education</h4>
              <div className="education-item">
                <h5>Georgia Institute of Technology</h5>
                <p>Bachelor of Science in Computer Science</p>
                <p>GPA: 4.0 • Expected Graduation: December 2027</p>
                <p className="coursework">
                  <strong>Relevant Coursework:</strong> Data Structures & Algorithms, 
                  Discrete Math, Objects & Design, Computer Organization & Programming, Linear Algebra
                </p>
              </div>
            </div>

            <div className="experience">
              <h4>Work Experience</h4>
              <div className="experience-item">
                <h5>Inspirit AI - Artificial Intelligence Researcher</h5>
                <p className="period">June 2025 - September 2025 • Remote</p>
                <ul>
                  <li>Developed and optimized ML decision tree models on public health data</li>
                  <li>Boosted XGBoost ensemble test accuracy by 1.2× and ROC-AUC/F1 by 1.07×</li>
                  <li>Applied Python grid search and Bayesian optimization for drug abuse insights</li>
                </ul>
              </div>
              
              <div className="experience-item">
                <h5>CodeNinjas - Software Instructor</h5>
                <p className="period">June 2022 - November 2022 • East Norriton, PA</p>
                <ul>
                  <li>Designed and delivered multi-level CS curricula for Python, Lua, Java, and JS</li>
                  <li>Launched and led free weekly HTML & CSS course at local library</li>
                  <li>Taught ~30 students in structured programs and ~25 students per library session</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
