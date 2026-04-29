import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const SkillBar = ({ title, percentage }) => (
  <div className="mb-4">
    <div className="d-flex justify-content-between mb-1">
      <span className="fw-bold">{title}</span>
      <span>{percentage}%</span>
    </div>
    <div className="progress" style={{ height: '8px', backgroundColor: '#333' }}>
      <motion.div
        className="progress-bar bg-primary"
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
      />
    </div>
  </div>
);

const Skills = () => {
  const skillsLeft = [
    { title: 'Web Design', percentage: 65 },
    { title: 'HTML/CSS', percentage: 95 },
    { title: 'JavaScript', percentage: 80 },
  ];
  
  const skillsRight = [
    { title: 'React JS', percentage: 70 },
    { title: 'Angular Js', percentage: 60 },
    { title: 'Bootstrap', percentage: 99 },
  ];

  return (
    <section id="skills" className="bg-dark-secondary text-white" style={{ backgroundColor: '#212529' }}>
      <Container>
        <div className="section-title">
          <p>My Level of Knowledge</p>
          <h2>My Skills</h2>
        </div>
        
        <Row>
          <Col md={6} className="pe-md-5">
            {skillsLeft.map((skill, index) => (
              <SkillBar key={index} {...skill} />
            ))}
          </Col>
          <Col md={6} className="ps-md-5 mt-4 mt-md-0">
            {skillsRight.map((skill, index) => (
              <SkillBar key={index} {...skill} />
            ))}
          </Col>
        </Row>
        
        <div className="text-center mt-5">
          <a href="#" className="btn btn-outline-light rounded-pill px-5">Download CV</a>
        </div>
      </Container>
    </section>
  );
};

export default Skills;
