import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './ProblemSection.css';

const ProblemSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const leftCardX = useTransform(scrollYProgress, [0, 0.5], [-100, 0]);
  const rightCardX = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const leftCardOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const rightCardOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);

  return (
    <section className="problem-section" ref={containerRef}>
      <div className="problem-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="problem-header"
        >
          <motion.span 
            className="problem-badge"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            What's going wrong
          </motion.span>
          <h2 className="problem-title">
            Selling a business is{' '}
            <span className="highlight-text">
              more complex
              <svg className="underline-svg" viewBox="0 0 200 12" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                  d="M2 8 Q 100 2, 198 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
                />
              </svg>
            </span>{' '}
            than ever.
          </h2>
        </motion.div>

        <div className="cards-wrapper">
          <motion.div
            className="problem-card before-card"
            style={{ x: leftCardX, opacity: leftCardOpacity }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
          >
            <h3 className="card-title">Before</h3>
            <ul className="card-list">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Less competition
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Financing was more accessible
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Lighter regulatory and compliance requirements
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Higher valuation multiples in many sectors
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Predictable market dynamics
              </motion.li>
            </ul>
          </motion.div>

          <motion.div
            className="problem-card today-card"
            style={{ x: rightCardX, opacity: rightCardOpacity }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
          >
            <div className="page-curl"></div>
            <h3 className="card-title">Today</h3>
            <ul className="card-list">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Due diligence takes <strong>64% longer</strong> than a decade ago
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                ESG and environmental compliance add new layers of scrutiny
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Decisions require consensus from larger decision-making groups
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Buyers expect digital maturity, even in traditional industries
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                Tax and HR compliance has become increasingly complex
              </motion.li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
