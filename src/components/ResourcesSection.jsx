import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './ResourcesSection.css';

const ResourcesSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const resources = [
    {
      platform: 'LinkedIn',
      title: 'LinkedIn',
      description: 'Daily insights, deal analyses, and discussions to challenge your M&A thinking and exit strategies.',
      buttonText: 'Connect on LinkedIn',
      gradient: 'linear-gradient(180deg, #024c75 0%, #002a42 100%)',
      borderColor: '#024c75',
      image: 'https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=400&h=300&fit=crop&q=80'
    },
    {
      platform: 'Blog',
      title: 'Blog',
      description: 'In-depth articles on M&A strategy, valuation techniques, and maximizing your company\'s exit value.',
      buttonText: 'Discover our articles',
      gradient: 'linear-gradient(180deg, #7f1d1d 0%, #450a0a 100%)',
      borderColor: '#7f1d1d',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=300&fit=crop&q=80',
      badge: 'Expert insights'
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        delay: i * 0.2,
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    })
  };

  return (
    <section className="resources-section" ref={sectionRef}>
      <div className="resources-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="resources-header"
        >
          <motion.span 
            className="resources-badge"
            whileHover={{ scale: 1.05 }}
          >
            My publications
          </motion.span>
          <h2 className="resources-title">Discover more resources</h2>
        </motion.div>

        <div className="resources-grid">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.platform}
              className="resource-card"
              style={{ 
                background: resource.gradient,
                borderColor: resource.borderColor,
                y: index === 0 ? y1 : y2
              }}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -15, 
                scale: 1.02,
                boxShadow: "0 40px 80px rgba(0, 0, 0, 0.3)",
                transition: { duration: 0.4 } 
              }}
            >
              <div className="card-image-area">
                <motion.img 
                  src={resource.image}
                  alt={resource.title}
                  className="resource-image"
                  loading="lazy"
                  initial={{ scale: 1.1 }}
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                />
                {resource.badge && (
                  <motion.div 
                    className="video-badge"
                    initial={{ opacity: 0, scale: 0, rotate: -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.08 }}
                  >
                    {resource.badge}
                    <span className="badge-arrow">↗</span>
                  </motion.div>
                )}
              </div>

              <div className="card-content-area">
                <motion.h3 
                  className="resource-title"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {resource.title}
                </motion.h3>
                <motion.p 
                  className="resource-description"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {resource.description}
                </motion.p>
                
                <motion.button
                  className="resource-button"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {resource.buttonText}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
