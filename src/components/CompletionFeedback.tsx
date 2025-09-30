import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './CompletionFeedback.css';

interface CompletionFeedbackProps {
  isDark?: boolean;
}

const CompletionFeedback: React.FC<CompletionFeedbackProps> = ({ isDark = false }) => {
  useEffect(() => {
    // Auto-hide after 3 seconds
    const timer = setTimeout(() => {
      // Component will be removed by parent's AnimatePresence
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="completion-feedback"
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 50 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 25,
        duration: 0.6 
      }}
    >
      <motion.div 
        className="feedback-content"
        initial={{ rotate: -10 }}
        animate={{ rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 15,
          delay: 0.1 
        }}
      >
        <motion.div 
          className="success-icon"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 0.6,
            delay: 0.2,
            times: [0, 0.3, 0.7, 1]
          }}
        >
          🎉
        </motion.div>
        
        <motion.div 
          className="feedback-text"
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <h3>Code Executed Successfully!</h3>
          <p> - Great job! Your code ran without errors.</p>
        </motion.div>

        <motion.div 
          className="feedback-particles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              initial={{ 
                opacity: 0, 
                scale: 0,
                x: 0,
                y: 0
              }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: Math.cos(i * 60 * Math.PI / 180) * 50,
                y: Math.sin(i * 60 * Math.PI / 180) * 50
              }}
              transition={{ 
                duration: 1.5,
                delay: 0.5 + i * 0.1,
                ease: "easeOut"
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default CompletionFeedback;
