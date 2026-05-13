import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tractor, Leaf, ShieldCheck, Clock, ArrowRight, PhoneCall, ChevronRight, Sprout, Settings } from 'lucide-react';
import './index.css';

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const equipment = [
    { name: 'John Deere 8R Series', type: 'Heavy Tractor', price: '$45/hr', icon: <Tractor size={32} /> },
    { name: 'Combine Harvester S700', type: 'Harvester', price: '$120/hr', icon: <Settings size={32} /> },
    { name: 'Seed Drill Pro', type: 'Planter', price: '$25/hr', icon: <Sprout size={32} /> }
  ];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">
          <Leaf color="#2e7d32" />
          <span>Agri</span>Rent
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#equipment">Equipment</a></li>
          <li><a href="#features">Features</a></li>
        </ul>
        <button className="btn-primary">Book Now</button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeIn}>
            Smart Farming Starts With <span>Smart Equipment</span>
          </motion.h1>
          <motion.p variants={fadeIn}>
            Rent premium agricultural machinery on demand. Maximize your yield without the burden of ownership and maintenance costs.
          </motion.p>
          <motion.div className="hero-buttons" variants={fadeIn}>
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Explore Fleet <ArrowRight size={18} />
            </button>
            <button className="btn-secondary">Learn More</button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="glass-panel hero-image-glass" style={{ width: '100%', height: '100%' }}>
             <img src="https://images.unsplash.com/photo-1592982537447-6f2a6a0a30cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Tractor in field" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px', opacity: 0.9 }} />
          </div>
        </motion.div>
      </section>

      {/* Equipment Section */}
      <section id="equipment" className="section">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
        >
          <h2>Featured Machinery</h2>
          <p>Top-tier equipment ready to be deployed to your fields immediately.</p>
        </motion.div>

        <motion.div 
          className="equipment-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {equipment.map((item, index) => (
            <motion.div key={index} className="glass-panel equipment-card" variants={fadeIn}>
              <div className="eq-icon-wrapper">
                {item.icon}
              </div>
              <h3>{item.name}</h3>
              <p>{item.type}</p>
              <div className="eq-price">{item.price}</div>
              <button className="btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                Rent Now <ChevronRight size={16} />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="section" style={{ background: 'var(--bg-darker)' }}>
        <div className="features-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
          >
            <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
              <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Agriculture" style={{ width: '100%', borderRadius: '8px', marginBottom: '2rem' }} />
              <div className="stats-grid">
                 <div className="glass-panel stat-card">
                   <h3>500+</h3>
                   <p>Active Farmers</p>
                 </div>
                 <div className="glass-panel stat-card">
                   <h3>120+</h3>
                   <p>Machinery Units</p>
                 </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Why Choose AgriRent?</h2>
            <ul className="feature-list">
              <motion.li className="feature-item" variants={fadeIn}>
                <ShieldCheck className="feature-icon" size={32} />
                <div>
                  <h4>Fully Insured & Maintained</h4>
                  <p>All our equipment is meticulously maintained and comes with full operational insurance.</p>
                </div>
              </motion.li>
              <motion.li className="feature-item" variants={fadeIn}>
                <Clock className="feature-icon" size={32} />
                <div>
                  <h4>Flexible Rental Periods</h4>
                  <p>Rent by the hour, day, or season. Our flexible plans adapt to your specific farming cycle.</p>
                </div>
              </motion.li>
              <motion.li className="feature-item" variants={fadeIn}>
                <PhoneCall className="feature-icon" size={32} />
                <div>
                  <h4>24/7 Field Support</h4>
                  <p>Experiencing an issue? Our mobile mechanics are dispatched immediately to keep you running.</p>
                </div>
              </motion.li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: '1rem' }}>
              <Leaf color="#2e7d32" />
              <span>Agri</span>Rent
            </div>
            <p style={{ color: 'var(--text-muted)' }}>Empowering modern agriculture with accessible, top-tier machinery on demand.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#equipment">Equipment</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="#">support@agrirent.com</a></li>
              <li><a href="#">+1 (555) 123-4567</a></li>
              <li><a href="#">123 Farm Road, Valley</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 AgriRent Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
