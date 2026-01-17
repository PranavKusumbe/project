import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './AboutSection.css';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section className="about-section" ref={sectionRef}>
      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          className="about-card"
        >
          <div className="about-content-wrapper">
            <motion.div className="about-text-side" style={{ y: textY }}>
              <motion.span 
                className="about-badge"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                About us
              </motion.span>

              <motion.h2 
                className="about-title"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <span className="name-highlight">Adrien Aouate</span>, Managing Partner
              </motion.h2>

              <motion.p 
                className="about-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Trusted advisor for divestiture strategy and strategic alliances.
              </motion.p>

              <motion.p 
                className="about-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.34 }}
              >
                With <strong>15+ years of experience</strong>, Adrien has advised leading industrial companies by identifying strategic buyers, maximizing enterprise value, and ensuring long-term workforce stability.
              </motion.p>

              <motion.p 
                className="about-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.38 }}
              >
                Strataure brings together a network of experts selected for their experience, rigor, and complementary expertise (tax, finance, law).
              </motion.p>

              <motion.button
                className="about-button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 20px 45px rgba(15, 23, 42, 0.3)" }}
                whileTap={{ scale: 0.98 }}
              >
                Learn more about us
              </motion.button>
            </motion.div>

            <motion.div className="about-image-side" style={{ y: imageY }}>
              <motion.div 
                className="profile-image-wrapper"
                initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7, type: "spring" }}
              >
                <div className="profile-image">
                  <motion.img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=700&fit=crop&q=80"
                    alt="Adrien Aouate - Managing Partner"
                    className="profile-photo"
                    initial={{ scale: 1.1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  <motion.div 
                    className="stat-badge stat-revenue"
                    initial={{ opacity: 0, x: -40, rotate: -5 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                    whileHover={{ scale: 1.08, y: -4 }}
                  >
                    <div className="stat-value">20+</div>
                    <div className="stat-label">successful exit made</div>
                  </motion.div>

                  <motion.div 
                    className="stat-badge stat-experience"
                    initial={{ opacity: 0, x: 40, rotate: 5 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, type: "spring", stiffness: 100 }}
                    whileHover={{ scale: 1.08, y: -4 }}
                  >
                    <div className="stat-value">15+</div>
                    <div className="stat-label">years of experience</div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
