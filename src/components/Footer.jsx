import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark py-4 border-top border-secondary">
      <Container>
        <Row className="align-items-center">
          <Col md={12} className="text-center">
            <p className="mb-0 text-white">
              &copy; 2025 <span className="text-white fw-bold">Rajat Bhardwaj</span>. All Rights Reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
