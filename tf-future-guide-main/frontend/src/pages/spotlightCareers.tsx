import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/components/spotlightCareers.css';
import careerData from './../data/career.json';

type Career = {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  imageUrl: string;
  link: string;
};

const SpotlightCareers: React.FC = () => {
  const [careers, setCareers] = useState<Career[]>([]);

  useEffect(() => {
    setCareers(careerData);
  }, []);

  return (
    <section className="spotlight-careers" id="SpotlightCareer">
      <h2 className="spotlight-title">Spotlight Careers</h2>
      <div className="careers-grid">
        {careers.map((career, index) => (
          <motion.div
            key={career.id}
            className="career-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="career-image-container">
              <img 
                src={career.imageUrl} 
                alt={career.title} 
                className="career-image" 
              />
            </div>
            <h3>{career.title}</h3>
            <p className="company">
              {career.company} - {career.location}
            </p>
            <p className="description">{career.description}</p>
            <div style={{ marginTop: 'auto' }}> {/* Pushes button to bottom */}
              <Link 
                to={career.link} 
                className="apply-btn"
                onClick={(e) => {
                  if (career.link.startsWith('http')) {
                    e.preventDefault();
                    window.open(career.link, '_blank');
                  }
                }}
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SpotlightCareers;