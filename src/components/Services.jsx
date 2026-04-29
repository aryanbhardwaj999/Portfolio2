import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaPalette, FaDesktop, FaPencilRuler, FaPaintBrush, FaChartArea, FaBullhorn } from 'react-icons/fa';

const ServiceCard = ({ icon, title, description, index }) => {
  return (
    <Col md={6} lg={4} className="mb-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ translateY: -8 }}
      >
        <Card className="h-100 bg-dark-secondary border-0 text-center p-4 shadow-sm" style={{ backgroundColor: '#212529' }}>
          <Card.Body>
            <div className="mb-4 text-primary fs-1 bg-dark d-inline-block p-3 rounded shadow">
              {icon}
            </div>
            <Card.Title className="fw-bold mb-3 text-white">{title}</Card.Title>
            <Card.Text className="text-white-50">
              {description}
            </Card.Text>
          </Card.Body>
        </Card>
      </motion.div>
    </Col>
  );
};

const Services = () => {
  const services = [
    {
      icon: <FaPalette />,
      title: 'Graphic Design',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      icon: <FaDesktop />,
      title: 'Web Design',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      icon: <FaPencilRuler />,
      title: 'UI/UX Design',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      icon: <FaPaintBrush />,
      title: 'App Design & Develop',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      icon: <FaChartArea />,
      title: 'Business Analysis',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      icon: <FaBullhorn />,
      title: 'SEO Marketing',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    }
  ];

  return (
    <section id="services" className="bg-dark-secondary text-white" style={{ backgroundColor: '#212529' }}>
      <Container>
        <div className="section-title">
          <p>What I Do?</p>
          <h2>Services</h2>
        </div>
        
        <Row>
          {services.map((service, index) => (
            <ServiceCard key={index} index={index} {...service} />
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Services;
