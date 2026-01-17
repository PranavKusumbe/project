import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './CTASection.css';

const CTASection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const iconScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section className="cta-section" ref={sectionRef}>
      <div className="cta-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          className="cta-card"
        >
          <div className="cta-content">
            <div className="cta-text-side">
              <motion.span 
                className="cta-badge"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Private advisory call
              </motion.span>

              <motion.h2 
                className="cta-title"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Ready to act on <span className="boost-underline">your strategy</span>?
              </motion.h2>

              <motion.p 
                className="cta-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Let's take 15 minutes to discuss your sale and growth projects:
              </motion.p>

              <motion.ul
                className="cta-bullets"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.34 }}
              >
                <li>Define your needs and objectives</li>
                <li>Assess the potential for collaboration</li>
                <li>Discover our tailored approach and methodology</li>
              </motion.ul>

              <motion.button
                className="cta-button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 25px 55px rgba(15, 23, 42, 0.35)" }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule a 15-minute call
              </motion.button>
            </div>

            <motion.div 
              className="cta-icon-side"
              style={{ scale: iconScale, rotate: iconRotate }}
            >
              <motion.div 
                className="boost-icon-wrapper"
                initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7, type: "spring" }}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <motion.img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=900&fit=crop&q=80"
                  alt="Strategic consultation"
                  className="cta-image"
                  initial={{ scale: 1.1 }}
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.div 
                  className="cta-arrow-badge"
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7V17"/>
                  </svg>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
