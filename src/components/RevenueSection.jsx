import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './RevenueSection.css';

const RevenueSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 1]);

  const industries = [
    'Technology',
    'Agri-food',
    'Logistics',
    'Electronics',
    'Services',
    'Manufacturing',
    'Automotive',
    'Retail & Wholesale'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <section className="revenue-section" ref={sectionRef}>
      <div className="revenue-container">
        <motion.div
          style={{ scale, opacity }}
          className="revenue-card"
        >
          <motion.span 
            className="revenue-badge"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            Success story
          </motion.span>

          <motion.h2 
            className="revenue-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          >
            Increase your <span className="cyan-text">exit value</span>
          </motion.h2>

          <motion.div
            className="revenue-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <p className="revenue-details">
              Selling your company is a once-in-a-lifetime event. Our mission is to remove execution risk, run a competitive process, and secure the best terms for shareholders, executives and teams.
            </p>
          </motion.div>

          <motion.div 
            className="companies-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div 
              className="revenue-industry-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              INDUSTRY
            </motion.div>
            {industries.map((industry) => (
              <motion.div
                key={industry}
                className="company-logo"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.1, 
                  color: "#06b6d4",
                  transition: { duration: 0.2 } 
                }}
              >
                <span className="logo-text">{industry}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default RevenueSection;
