import React from 'react';
import { motion } from 'framer-motion';
import './SocialProof.css';

const industries = [
  'Technology',
  'Agri-food',
  'Logistics',
  'Electronics',
  'Services',
  'Manufacturing',
  'Automotive',
  'Retail & Wholesale',
  'Healthcare',
  'Finance',
  'Construction',
  'Energy',
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.2,
    },
  },
};

const pillVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const SocialProof = () => {
  return (
    <section className="social-proof-section" aria-label="Social proof">
      <motion.div
        className="social-proof-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: {
            opacity: 1,
            transition: { duration: 0.6, ease: 'easeOut' }
          },
          hidden: { opacity: 1 }
        }}
      >
        <div className="sp-left">
          <h2 className="sp-title">
            Diverse sectors &amp; situations
            <span className="subtitle">Consistent results</span>
          </h2>
        </div>

        <div className="sp-right">
          <motion.div
            className="sp-pills-grid"
            variants={containerVariants}
          >
            {industries.map((industry) => (
              <motion.div
                key={industry}
                className="sp-industry-pill"
                variants={pillVariants}
                whileHover={{
                  translateY: -4,
                  boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                {industry}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default SocialProof;
