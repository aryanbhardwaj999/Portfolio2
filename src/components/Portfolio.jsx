import React, { useState } from 'react';
import { Container, Row, Col, Modal, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Project 1',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1352&q=80',
    description: 'A full-stack web application built with React and Node.js.'
  },
  {
    id: 2,
    title: 'Project 2',
    category: 'UI',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    description: 'Modern UI design for a mobile banking app.'
  },
  {
    id: 3,
    title: 'Project 3',
    category: 'React',
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    description: 'React dashboard with data visualization.'
  },
  {
    id: 4,
    title: 'Project 4',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    description: 'E-commerce website with payment integration.'
  },
  {
    id: 5,
    title: 'Project 5',
    category: 'React',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    description: 'Real-time chat application using Socket.io.'
  },
  {
    id: 6,
    title: 'Project 6',
    category: 'UI',
    image: 'https://images.unsplash.com/photo-1550439062-609e1531270e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    description: 'Landing page design for a SaaS product.'
  }
];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const handleClose = () => setShowModal(false);
  const handleShow = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  return (
    <section id="portfolio" className="bg-dark text-white">
      <Container>
        <div className="section-title">
          <p>My Work</p>
          <h2>Portfolio</h2>
        </div>
        
        <div className="d-flex justify-content-center mb-5">
          {['All', 'Web', 'React', 'UI'].map(category => (
            <button
              key={category}
              className={`btn mx-2 ${filter === category ? 'text-primary' : 'text-muted'}`}
              onClick={() => setFilter(category)}
              style={{ fontWeight: 500, background: 'none', border: 'none' }}
            >
              {category}
              {filter === category && (
                <motion.div
                  layoutId="underline"
                  style={{ height: '2px', background: '#20c997', marginTop: '5px' }}
                />
              )}
            </button>
          ))}
        </div>
        
        <motion.div layout className="row">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <Col md={6} lg={4} key={project.id} className="mb-4">
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="position-relative overflow-hidden rounded"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleShow(project)}
                >
                  <div className="portfolio-item-wrapper">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="img-fluid w-100"
                      style={{ transition: 'transform 0.5s ease' }}
                    />
                    <div 
                      className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center flex-column"
                      style={{ 
                        background: 'rgba(0,0,0,0.7)', 
                        opacity: 0, 
                        transition: 'opacity 0.3s ease' 
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = 1;
                        e.currentTarget.previousSibling.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = 0;
                        e.currentTarget.previousSibling.style.transform = 'scale(1)';
                      }}
                    >
                      <h4 className="text-white mb-2">{project.title}</h4>
                      <p className="text-primary mb-0">{project.category}</p>
                      <div className="mt-3 text-white fs-4">
                        <FaPlus />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </AnimatePresence>
        </motion.div>

        <Modal show={showModal} onHide={handleClose} size="lg" centered contentClassName="bg-dark text-white border-secondary">
          <Modal.Header closeButton closeVariant="white" className="border-secondary">
            <Modal.Title>{selectedProject?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <img src={selectedProject?.image} alt={selectedProject?.title} className="img-fluid rounded mb-3" />
            <p><strong>Category:</strong> {selectedProject?.category}</p>
            <p>{selectedProject?.description}</p>
          </Modal.Body>
          <Modal.Footer className="border-secondary">
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary">
              View Details
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </section>
  );
};

export default Portfolio;
