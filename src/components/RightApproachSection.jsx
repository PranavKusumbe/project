import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './RightApproachSection.css';

const RightApproachSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const rightApproaches = [
    { text: "A specialist firm to run a competitive and confidential process", delay: 0.1 },
    { text: "Contact 150–300 potential acquirers", delay: 0.2 },
    { text: "Test several industries every month", delay: 0.3 },
    { text: "Reach decision-makers directly", delay: 0.4 },
    { text: "Vary outreach channels: letters, email, phone, LinkedIn", delay: 0.5 },
    { text: "Follow a proven acquisition methodology", delay: 0.6 }
  ];

  const cardVariants = {
    hidden: { opacity: 0, x: -60, scale: 0.95 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: i * 0.12,
        type: "spring",
        stiffness: 90,
        damping: 14
      }
    })
  };

  return (
    <section className="right-approach-section" ref={sectionRef}>
      <motion.div 
        className="approach-bg-pattern"
        style={{ y: backgroundY }}
      />
      
      <div className="right-approach-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="right-approach-header"
        >
          <h2 className="approach-title">
            This approach has reached its limits.
          </h2>
          <p className="approach-subtitle">
            It exhausts both sellers and buyers — without creating competitive tension.<br />
            What is actually needed:
          </p>
        </motion.div>

        <div className="right-approaches">
          {rightApproaches.map((approach, index) => (
            <motion.div
              key={index}
              className="right-card"
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              whileHover={{ 
                scale: 1.03,
                x: 8,
                boxShadow: "0 20px 50px rgba(34, 197, 94, 0.2)",
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="check-icon"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.12 + 0.25,
                  type: "spring",
                  stiffness: 200
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="11" fill="#22c55e"/>
                  <path d="M7 12L10.5 15.5L17 8.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
              <motion.h3 
                className="right-text"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 + 0.35, duration: 0.5 }}
              >
                {approach.text}
              </motion.h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RightApproachSection;
