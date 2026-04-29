import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="bg-dark text-white">
      <Container>
        <div className="section-title">
          <p>Know Me More</p>
          <h2>About Me</h2>
        </div>
        
        <Row className="align-items-center">
          <Col md={8} className="text-center text-md-start">
            <h3 className="mb-3 fw-bold">I'm <span className="text-primary">Rajat Bhardwaj,</span> a Web Developer</h3>
            <p className="mb-4 text-white" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              I help you build brand for your business at an affordable price. Thousands of clients have procured exceptional results while working with our dedicated team. when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
            <p className="mb-4 text-white" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              Delivering work within time and budget which meets client’s requirements is our moto. Lorem Ipsum has been the industry's standard dummy text ever when an unknown printer took a galley.
            </p>
          </Col>
          <Col md={4}>
            <div className="ps-lg-4">
              <ul className="list-unstyled text-light">
                <li className="mb-3 border-bottom border-secondary pb-3"><strong className="text-white">Name:</strong> Rajat Bhardwaj</li>
                <li className="mb-3 border-bottom border-secondary pb-3"><strong className="text-white">Email:</strong> <span className="text-white">chat@rajat.com</span></li>
                <li className="mb-3 border-bottom border-secondary pb-3"><strong className="text-white">Age:</strong> <span className="text-white">28 Years</span></li>
                <li className="mb-0"><strong className="text-white">From:</strong> <span className="text-white">Jaipur, Rajasthan, India</span></li>
              </ul>
              <div className="mt-4">
                 <a href="/cv.pdf" download className="btn btn-primary rounded-pill px-5">Download CV</a>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="mt-5 pt-4 text-center">
          <Col xs={6} md={3} className="mb-4 mb-md-0 border-end border-secondary">
            <h1 className="fw-bold display-4 text-secondary mb-0">10+</h1>
            <p className="text-white-50">Years Experiance</p>
          </Col>
          <Col xs={6} md={3} className="mb-4 mb-md-0 border-end border-secondary">
            <h1 className="fw-bold display-4 text-secondary mb-0">250+</h1>
            <p className="text-white-50">Happy Clients</p>
          </Col>
          <Col xs={6} md={3} className="mb-4 mb-md-0 border-end border-secondary">
            <h1 className="fw-bold display-4 text-secondary mb-0">650+</h1>
            <p className="text-white-50">Projects Done</p>
          </Col>
          <Col xs={6} md={3}>
            <h1 className="fw-bold display-4 text-secondary mb-0">38</h1>
            <p className="text-white-50">Get Awards</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
