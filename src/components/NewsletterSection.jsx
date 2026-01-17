import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import './NewsletterSection.css';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const iconY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section className="newsletter-section" ref={sectionRef}>
      <div className="newsletter-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          className="newsletter-card"
        >
          <div className="newsletter-content">
            <div className="newsletter-text-side">
              <motion.span 
                className="newsletter-badge"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                📰 The Art of the Exit Newsletter
              </motion.span>

              <motion.h2 
                className="newsletter-title"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Master the art of{' '}
                <span className="title-underline-cyan">strategic exits</span>
              </motion.h2>

              <motion.p 
                className="newsletter-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Every two weeks, receive one email to help you plan your exit: practical insights, deal structures, and lessons from recent transactions to secure a smoother, higher-value sale.
              </motion.p>

              <motion.div 
                className="newsletter-form"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input"
                />
                <motion.button
                  className="newsletter-button"
                  whileHover={{ scale: 1.05, y: -2, boxShadow: "0 20px 45px rgba(6, 182, 212, 0.35)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Subscribe to the newsletter
                </motion.button>
              </motion.div>
            </div>

            <motion.div 
              className="newsletter-icon-side"
              style={{ y: iconY, rotate: iconRotate }}
            >
              <motion.div 
                className="email-icon-wrapper"
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7, type: "spring" }}
                whileHover={{ scale: 1.08, rotate: 3 }}
              >
                <div className="email-icon">
                  <motion.img 
                    src="https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=300&h=300&fit=crop&q=80"
                    alt="Newsletter"
                    className="newsletter-image"
                    initial={{ scale: 1.1 }}
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div 
                    className="notification-badge"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                  >
                    3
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

export default NewsletterSection;
