import React from 'react';
import { useInView } from 'react-intersection-observer';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const skillCategories = [
    {
      name: 'Programming Languages',
      skills: [
        { name: 'Java', level: 95 },
        { name: 'Python', level: 90 },
        { name: 'C++', level: 85 },
        { name: 'C', level: 80 },
        { name: 'TypeScript', level: 85 },
        { name: 'JavaScript', level: 90 },
        { name: 'SQL', level: 80 },
        { name: 'HTML/CSS', level: 85 },
        { name: 'Dart', level: 75 },
        { name: 'Swift', level: 70 },
        { name: 'Bash', level: 75 }
      ]
    },
    {
      name: 'Frameworks & Libraries',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 80 },
        { name: 'Next.js', level: 75 },
        { name: 'TensorFlow', level: 85 },
        { name: 'PyTorch', level: 80 },
        { name: 'FastAPI', level: 75 },
        { name: 'Flutter', level: 80 },
        { name: 'Flask', level: 75 },
        { name: 'Pandas', level: 85 }
      ]
    },
    {
      name: 'Tools & Systems',
      skills: [
        { name: 'AWS', level: 80 },
        { name: 'Google Cloud', level: 75 },
        { name: 'Azure', level: 70 },
        { name: 'Docker', level: 85 },
        { name: 'Git', level: 90 },
        { name: 'TCP/IP Sockets', level: 80 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MySQL', level: 75 },
        { name: 'LLMs', level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2
          ref={ref}
          className={`section-title ${inView ? 'animate-fade-in' : ''}`}
        >
          Technical Skills
        </h2>

        <div className="skills-content">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.name}
              className={`skill-category ${inView ? 'animate-slide-up' : ''}`}
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <h3 className="category-title">{category.name}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className={`skill-item ${inView ? 'animate-scale-in' : ''}`}
                    style={{ animationDelay: `${categoryIndex * 0.2 + skillIndex * 0.1}s` }}
                  >
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className={`skill-progress ${inView ? 'animate-progress' : ''}`}
                        style={{ 
                          width: inView ? `${skill.level}%` : '0%',
                          animationDelay: `${categoryIndex * 0.2 + skillIndex * 0.1 + 0.3}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className={`additional-skills ${inView ? 'animate-fade-in' : ''}`}>
            <h3>Additional Expertise</h3>
            <div className="expertise-grid">
              <div className="expertise-item">
                <h4>AI/ML & Data Science</h4>
                <p>Machine Learning, Deep Learning, Data Analysis, Statistical Modeling, XGBoost, Bayesian Optimization</p>
              </div>
              <div className="expertise-item">
                <h4>Systems Programming</h4>
                <p>Multithreading, TCP/IP Networking, Boost Libraries, Pybind11, Performance Optimization</p>
              </div>
              <div className="expertise-item">
                <h4>Mobile Development</h4>
                <p>React Native, Flutter, Cross-platform Development, Native iOS/Android</p>
              </div>
              <div className="expertise-item">
                <h4>DevOps & Cloud</h4>
                <p>CI/CD Pipelines, Containerization, Cloud Infrastructure, API Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
