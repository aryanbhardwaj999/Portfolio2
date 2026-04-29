import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';

const ResumeItem = ({ year, degree, university, description }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="resume-item mb-4 p-4 rounded bg-dark border border-secondary"
  >
    <span className="badge bg-primary text-white mb-2">{year}</span>
    <h4 className="mt-2 text-white">{degree}</h4>
    <p className="text-primary mb-3">{university}</p>
    <p className="text-white-50 mb-0">{description}</p>
  </motion.div>
);

const Resume = () => {
  const education = [
    {
      year: '2000 - 2004',
      degree: 'Computer Science',
      university: 'International University',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      year: '2005 - 2008',
      degree: 'Bachelor Degree',
      university: 'University of California',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      year: '2009 - 2012',
      degree: 'Master Degree',
      university: 'Harvard University',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    }
  ];

  const experience = [
    {
      year: '2012 - 2013',
      degree: 'Jr. UI UX Designer',
      university: 'Themeforest',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      year: '2014 - 2016',
      degree: 'Jr. Product Designer',
      university: 'Dribbble',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    },
    {
      year: '2017 - 2019',
      degree: 'Product Designer',
      university: 'Adobe',
      description: 'Lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.'
    }
  ];

  return (
    <section id="resume" className="bg-dark text-white">
      <Container>
        <div className="section-title">
          <p>Resume</p>
          <h2>Summary</h2>
        </div>
        
        <Row>
          <Col md={6}>
            <h3 className="mb-4 fw-bold">My Education</h3>
            {education.map((item, index) => (
              <ResumeItem key={index} {...item} />
            ))}
          </Col>
          <Col md={6} className="mt-5 mt-md-0">
            <h3 className="mb-4 fw-bold">My Experience</h3>
            {experience.map((item, index) => (
              <ResumeItem key={index} {...item} />
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Resume;
