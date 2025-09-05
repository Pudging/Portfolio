import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  
  const fullText = "Kevin Ketong Gao";
  
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text animate-fade-in">
          <h1>
            Hi, I'm{' '}
            <span className="gradient-text">
              {text}
              {showCursor && <span className="cursor">|</span>}
            </span>
          </h1>
          <p className="hero-subtitle">
            Computer Science Student at Georgia Tech
          </p>
          <p className="hero-description">
            Passionate about software engineering, AI/ML, and building impactful solutions
          </p>
        </div>

        <div className="hero-terminal animate-slide-up">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="terminal-button red"></span>
              <span className="terminal-button yellow"></span>
              <span className="terminal-button green"></span>
            </div>
            <span className="terminal-title">kevin@portfolio ~</span>
          </div>
          <div className="terminal-content">
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="command">whoami</span>
            </div>
            <div className="terminal-line">
              <span className="output">Kevin Ketong Gao - CS Student & Developer</span>
            </div>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="command">cat skills.txt</span>
            </div>
            <div className="terminal-line">
              <span className="output">Full-Stack Development • AI/ML • Systems Programming</span>
            </div>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="command">ls projects/</span>
            </div>
            <div className="terminal-line">
              <span className="output">Narcompass • Trading Engine • Yugioh Optimizer • FRC Robot</span>
            </div>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="command blinking">_</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
