import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const testimonials = [
    {
      name: "Marc Lamboley",
      title: "CEO",
      company: "ENORD",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
      text: "Working with Strataure transformed our exit strategy. Their deep expertise in M&A helped us identify the right acquirers and maximize our enterprise value.",
      link: "Read more"
    },
    {
      name: "Sophie Laurent",
      title: "Founder & CEO",
      company: "TechVentures",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
      text: "Excellent M&A advisory. Their contribution significantly improved our deal structure and provided effective solutions, increasing valuation and improving outcomes.",
      link: "Read more"
    },
    {
      name: "Pierre Dubois",
      title: "Managing Director",
      company: "Industrial Corp",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
      text: "A well-structured approach with concrete case studies and shared experiences. Practical tools combined with great atmosphere for a successful transaction.",
      link: "Read more"
    },
    {
      name: "Thomas Bernard",
      title: "Chairman",
      company: "Eskimoz",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80",
      text: "We engaged Strataure to analyze our acquisition strategy. Their professionalism and expertise exceeded expectations. Highly recommended.",
      link: ""
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: i * 0.1,
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    })
  };

  return (
    <section className="testimonials-section" ref={sectionRef}>
      <motion.div 
        className="testimonials-bg-pattern"
        style={{ y: backgroundY }}
      />
      <div className="testimonials-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="testimonials-header"
        >
          <motion.span 
            className="testimonials-badge"
            whileHover={{ scale: 1.05 }}
          >
            Client testimonials
          </motion.span>
          <h2 className="testimonials-title">What our clients say</h2>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="testimonial-card"
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -12, 
                boxShadow: "0 30px 60px rgba(15, 23, 42, 0.15)",
                transition: { duration: 0.3 } 
              }}
            >
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <motion.img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="avatar-image"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="company-badge">{testimonial.company}</div>
                </div>
                <div className="testimonial-info">
                  <h3 className="testimonial-name">{testimonial.name}</h3>
                  <p className="testimonial-title">{testimonial.title}</p>
                </div>
              </div>

              <p className="testimonial-text">{testimonial.text}</p>
              
              {testimonial.link && (
                <motion.a 
                  href="#" 
                  className="testimonial-link"
                  whileHover={{ x: 5 }}
                >
                  {testimonial.link} →
                </motion.a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
