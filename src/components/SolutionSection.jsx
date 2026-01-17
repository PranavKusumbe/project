import { motion } from 'framer-motion';
import './SolutionSection.css';

const wrongSolutions = [
  { text: "Accept only already profitable companies" },
  { text: "Contact only a limited network of enterprises" },
  { text: "Focus on a single industry" },
  { text: "Get blocked at the secretary or intermediary level" }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1, // Stagger delay for cards
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -15 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
      delay: 0.15, // Delay icon animation relative to card
    },
  },
};

const SolutionSection = () => {
  return (
    <section className="solution-section">
      <div className="solution-bg-pattern" />
      
      <div className="solution-container">
        <motion.div
          className="solution-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="solution-title">
            The usual response{' '}
            <span className="highlight-solution">from consulting firms</span>
          </h2>
        </motion.div>

        <motion.div
          className="wrong-solutions"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
        >
          {wrongSolutions.map((solution) => (
            <motion.div
              key={solution.text}
              className="wrong-card"
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: "0 20px 40px -10px var(--problem-card-hover-shadow)",
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <motion.div className="x-icon" variants={iconVariants}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </motion.div>
              <motion.h3 
                className="wrong-text"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.4 } }
                }}
              >
                {solution.text}
              </motion.h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;
