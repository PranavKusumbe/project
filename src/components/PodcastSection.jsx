import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './PodcastSection.css';

const PodcastSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [-5, 10]);

  return (
    <section className="podcast-section" ref={sectionRef}>
      <div className="podcast-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          className="podcast-card"
        >
          <div className="podcast-content">
            <div className="podcast-text-side">
              <motion.span 
                className="podcast-badge"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Our YouTube channel
              </motion.span>

              <motion.h2 
                className="podcast-title"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Stay ahead of the deal with{' '}
                <span className="title-underline">practical strategies</span>
              </motion.h2>

              <motion.p 
                className="podcast-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Get practical strategies to sell your business and attract serious buyers.
              </motion.p>

              <motion.p 
                className="podcast-topics"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                We cover: deal process, structuring, valuation, buyer identification, negotiation, teams, and real-life case studies.
              </motion.p>

              <motion.p 
                className="podcast-tagline"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                No jargon. Only proven tactics you can apply today.
              </motion.p>

              <motion.button
                className="podcast-button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 20px 50px rgba(220, 38, 38, 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                Discover the channel
              </motion.button>
            </div>

            <motion.div className="podcast-image-side" style={{ y: imageY }}>
              <motion.div 
                className="podcast-image-wrapper"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7, type: "spring" }}
              >
                <motion.div 
                  className="podcast-image"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=500&fit=crop&q=80"
                    alt="Podcast studio"
                    className="podcast-photo"
                  />
                  <div className="play-button">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="top-badge"
                  style={{ rotate: badgeRotate }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="badge-content">
                    <div className="badge-title">Top 10</div>
                    <div className="badge-subtitle">M&A Content<br />on YouTube</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PodcastSection;
