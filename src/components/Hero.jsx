import React from 'react';
import Typewriter from 'typewriter-effect';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="d-flex align-items-center" style={{
      height: '100vh',
      backgroundImage: 'url(https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      position: 'relative'
    }}>
      <div className="overlay" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)'
      }}></div>
      
      <Container style={{ position: 'relative', zIndex: 1 }}>
        <Row className="justify-content-center text-center">
          <Col md={10}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-white mb-3" style={{ fontSize: '1.75rem', fontWeight: 500 }}>Welcome</h2>
              <h1 className="text-white mb-4 fw-bold" style={{ fontSize: '3.5rem' }}>
                I'm <span className="text-primary">Rajat Bhardwaj</span>
              </h1>
              <div className="text-white mb-4 fs-3 fw-light">
                <Typewriter
                  options={{
                    strings: ['based in Jaipur, Rajasthan, India.', 'a Web Developer.', 'a Freelancer.'],
                    autoStart: true,
                    loop: true,
                    delay: 75,
                  }}
                />
              </div>
              <div className="d-flex justify-content-center gap-3 mt-5">
                <Button variant="outline-primary" size="lg" className="rounded-pill px-5 py-3 border-2 fw-bold" href="#contact" style={{
                  color: '#20c997',
                  borderColor: '#20c997'
                }}>
                  Hire Me
                </Button>
              </div>
            </motion.div>
            
            <motion.div 
              className="position-absolute start-50 translate-middle-x"
              style={{ bottom: '-150px' }}
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <a href="#about" className="text-white fs-1">
                <i className="fas fa-chevron-down"></i>
              </a>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
