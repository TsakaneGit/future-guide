import React from 'react';
import { motion } from 'framer-motion';
import '../styles/components/HomePage.css';

// Icons for each card 
import { FaGraduationCap, FaUniversity, FaSearch } from 'react-icons/fa';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: 'spring',
      stiffness: 100,
      damping: 10
    },
  }),
  hover: {
    y: -10,
    boxShadow: '0 15px 30px rgba(67, 97, 238, 0.2)'
  }
};

const buttonVariants = {
  hover: {
    scale: 1.05,
    boxShadow: '0 4px 12px rgba(67, 97, 238, 0.3)',
    transition: {
      duration: 0.3
    }
  },
  tap: {
    scale: 0.98
  }
};

const HomePage: React.FC = () => {
  const cards = [
    {
      title: 'High School Student',
      description: 'Discover career paths that match your interests and plan your education journey.',
      icon: <FaGraduationCap className="card-icon" />,
      color: '#4361ee'
    },
    {
      title: "I'm in College / University",
      description: 'Find internships, specializations, and career opportunities aligned with your studies.',
      icon: <FaUniversity className="card-icon" />,
      color: '#4361ee'
    },
    {
      title: "I'm Exploring Career Options",
      description: 'Considering a career change or just exploring? Discover paths that match your skills and interests.',
      icon: <FaSearch className="card-icon" />,
      color: '#4361ee' // Using consistent color from first card
    }
  ];

  return (
    <main className="main-section" id="WhoAreYou">
      <motion.section 
        className="identity-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <motion.h2 
            className="section-title"
          >
            Who Are You?
          </motion.h2>
          <motion.div 
            className="title-underline"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />
        </motion.div>

        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Choose your current status to unlock personalized career guidance.
        </motion.p>

        <div className="card-container">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="info-card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              style={{ borderTop: `4px solid ${card.color}` }}
            >
              <div className="card-icon-container" style={{ color: card.color }}>
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <div className="button-container">
                <motion.button
                  className="card-button"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  style={{ backgroundColor: card.color }}
                  onClick={() => {
                    if (card.title === 'High School Student') {
                      window.location.href = '/universities';
                    } else if (card.title === "I'm in College / University") {
                      window.location.href = '/resources';
                    } else if (card.title === "I'm Exploring Career Options") {
                      window.location.href = '/careers';
                    }
                  }}
                >
                  Start Here
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </main>
  );
};

export default HomePage;