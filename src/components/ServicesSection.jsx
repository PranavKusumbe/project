import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './ServicesSection.css';

const ServicesSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const services = [
    {
      id: '01',
      title: 'SEARCH FOR AN ACQUIRER',
      subtitle: 'Targeting buyers aligned with your objectives',
      description: "Strataure turns the sale of your company into an opportunity to create long-term value while preserving its future. We support shareholders from initial diagnosis to closing by combining strategic insight, robust valuation, and a fully confidential process.",
      highlight: "",
      description2: "",
      details: "We design a tailored buyer search, coordinate all advisors, and support negotiations to align business continuity, employment, and local ecosystems. In contexts such as the Florange law, social and territorial considerations are fully integrated.",
      buttonText: "Discuss your exit options",
      gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
      borderGradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop"
    },
    {
      id: '02',
      title: 'COACHING',
      subtitle: 'Driving your own business sale with expert coaching',
      description: "Our multi-month coaching program helps business owners sell their company themselves while aiming for the best possible price. You benefit from a clear methodology, key templates, and negotiation guidance.",
      highlight: "",
      description2: "",
      details: "This done-with-you approach allows you to stay in control, reduce risk, strengthen your position with buyers, and increase your chances of a successful exit.",
      buttonText: "Book a strategy call",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
      borderGradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
    },
    {
      id: '03',
      title: 'SMART ACQUISITIONS',
      subtitle: 'Turning acquisition strategy into concrete deals',
      description: "Strataure supports corporate leaders and private equity investors in building and executing acquisition strategies. We map your market, identify and analyze high-potential targets, and assess strategic fit, financial performance, and synergies.",
      highlight: "",
      description2: "",
      highlight2: "",
      description3: "",
      details: "Our team then guides you through negotiations, closing, and coordination of legal, tax, and financial advisors.",
      buttonText: "Reserve your slot",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
      borderGradient: "linear-gradient(135deg, #22d3ee, #3b82f6)",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop"
    }
  ];

  return (
    <section className="services-section" ref={containerRef}>
      <div className="services-sticky-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="services-header"
        >
          <motion.span 
            className="services-badge"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            our offer
          </motion.span>
          <h2 className="services-title">
            Strategic advisory{' '}
            <span className="highlight-services">
              services
              <svg className="underline-services" viewBox="0 0 280 12" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                  d="M2 8 Q 140 2, 278 8"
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
            </span>
          </h2>
          <p className="services-subtitle">
            We help our clients identify ideal acquirers and design the most effective strategy to drive results.
          </p>
        </motion.div>

        <div className="services-cards-wrapper">
          {services.map((service, index) => {
            const cardProgress = useTransform(
              scrollYProgress,
              [index * 0.25, (index + 1) * 0.25],
              [1, 0.95]
            );
            
            const cardY = useTransform(
              scrollYProgress,
              [index * 0.25, (index + 1) * 0.25],
              [0, -50]
            );

            return (
              <motion.div
                key={service.id}
                className={`service-card ${service.isLight ? 'light-card' : ''}`}
                style={{
                  scale: cardProgress,
                  y: cardY,
                  position: 'sticky',
                  top: `${100 + index * 30}px`,
                  zIndex: services.length - index
                }}
              >
                <div 
                  className="card-border"
                  style={{ background: service.borderGradient }}
                >
                  <div className="card-content">
                    <div 
                      className="card-image"
                      style={{ 
                        backgroundImage: `url(${service.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      <div 
                        className="image-overlay"
                        style={{ background: service.gradient }}
                      ></div>
                      <motion.h3 
                        className="card-number-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <span className="card-number">{service.id}.</span> {service.title}
                      </motion.h3>
                    </div>

                    <div className="card-text-content">
                      <motion.h4 
                        className="card-subtitle"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        {service.subtitle}
                      </motion.h4>
                      
                      <motion.p 
                        className="card-description"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                      >
                        {service.description}
                        <strong>{service.highlight}</strong>
                        {service.description2}
                        {service.highlight2 && (
                          <>
                            <strong>{service.highlight2}</strong>
                            {service.description3}
                          </>
                        )}
                      </motion.p>

                      <motion.p 
                        className="card-details"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                      >
                        {service.details}
                      </motion.p>

                      <motion.button
                        className="card-button"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {service.buttonText}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
