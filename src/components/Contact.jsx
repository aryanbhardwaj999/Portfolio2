import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaGithub, FaDribbble, FaGoogle, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend or service like Formspree
    // For now, we'll just simulate a successful submission
    
    // To make this work with email, you can use Formspree:
    // 1. Go to https://formspree.io/
    // 2. Create a form and get your unique URL
    // 3. Replace the code below to post to that URL
    
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      alert("Message Sent! (Demo Mode)\n\nTo actually receive emails, you need to connect a service like Formspree or EmailJS.\n\nCheck the Contact.jsx file for instructions.");
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="bg-dark text-white">
      <Container>
        <div className="section-title">
          <p>Feel free to contact me</p>
          <h2>Get in Touch</h2>
        </div>
        
        <Row>
          <Col md={4} className="mb-5 mb-md-0">
            <div className="contact-info">
              <h3 className="mb-4 fw-bold">Address</h3>
              <p className="mb-5 text-white">
                Jaipur, Rajasthan,<br />
                India
              </p>
              
              <div className="d-flex align-items-center mb-4">
                <div className="icon text-primary fs-4 me-3">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="text-white mb-0">(060) 444 434 444</p>
                  <p className="text-white mb-0">(060) 555 545 555</p>
                </div>
              </div>
              
              <div className="d-flex align-items-center mb-5">
                <div className="icon text-primary fs-4 me-3">
                  <FaEnvelope />
                </div>
                <div>
                  <p className="text-white mb-0">chat@rajat.com</p>
                </div>
              </div>
              
              <div className="social-icons">
                <h5 className="mb-3">Follow Me</h5>
                <div className="d-flex gap-3">
                  {[
                    { icon: <FaInstagram />, url: 'https://instagram.com/yourusername' },
                    { icon: <FaFacebookF />, url: 'https://facebook.com/yourusername' },
                    { icon: <FaGithub />, url: 'https://github.com/yourusername' },
                    { icon: <FaLinkedinIn />, url: 'https://linkedin.com/in/yourusername' },
                    { icon: <FaTwitter />, url: 'https://twitter.com/yourusername' }
                  ].map((item, index) => (
                    <a 
                      key={index} 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-white fs-5 transition-all hover-primary"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Col>
          
          <Col md={8}>
            <h3 className="mb-4 fw-bold">Send us a note</h3>
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6} className="mb-4">
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-dark-secondary border-secondary text-white py-3 shadow-sm"
                    style={{ backgroundColor: '#212529' }}
                  />
                </Col>
                <Col md={6} className="mb-4">
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-dark-secondary border-secondary text-white py-3 shadow-sm"
                    style={{ backgroundColor: '#212529' }}
                  />
                </Col>
              </Row>
              <div className="mb-4">
                <Form.Control
                  as="textarea"
                  name="message"
                  rows={5}
                  placeholder="Enter Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="bg-dark-secondary border-secondary text-white shadow-sm"
                  style={{ backgroundColor: '#212529' }}
                />
              </div>
              
              <div className="text-center text-md-start">
                <Button variant="primary" type="submit" size="lg" className="rounded-pill px-5 shadow-sm">
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
              
              {status === 'success' && (
                <Alert variant="success" className="mt-3">
                  Message sent successfully!
                </Alert>
              )}
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
