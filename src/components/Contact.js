import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: FaEnvelope,
      title: 'Email',
      value: 'kgao67@gatech.edu',
      link: 'mailto:kgao67@gatech.edu'
    },
    {
      icon: FaGithub,
      title: 'GitHub',
      value: 'github.com/pudging',
      link: 'https://github.com/pudging'
    },
    {
      icon: FaLinkedin,
      title: 'LinkedIn',
      value: 'linkedin.com/in/kevin-gao-ba73a328/',
      link: 'https://linkedin.com/in/kevin-gao-ba73a328/'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: 'Atlanta, GA',
      link: null
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2
          className={`section-title ${inView ? 'animate-fade-in' : ''}`}
        >
          Get In Touch
        </h2>

        <div className="contact-content">
          <div className={`contact-info ${inView ? 'animate-slide-left' : ''}`}>
            <h3>Let's Connect</h3>
            <p>
              I'm always interested in new opportunities, collaborations, and interesting projects. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <div
                  key={method.title}
                  className={`contact-method ${inView ? 'animate-slide-up' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="contact-icon">
                    <method.icon />
                  </div>
                  <div className="contact-details">
                    <h4>{method.title}</h4>
                    {method.link ? (
                      <a href={method.link} target="_blank" rel="noopener noreferrer">
                        {method.value}
                      </a>
                    ) : (
                      <span>{method.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-availability">
              <h4>Availability</h4>
              <p>Currently seeking internship opportunities for Summer 2025</p>
              <p>Open to full-time positions starting December 2027</p>
            </div>
          </div>

          <div className={`contact-form-container ${inView ? 'animate-slide-right' : ''}`}>
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitStatus === 'success' && (
                <div className="success-message">
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
