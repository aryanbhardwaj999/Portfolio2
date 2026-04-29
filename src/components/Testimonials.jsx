import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Dennis Jacques',
      role: 'User from USA',
      text: 'Only trying it out since a few days. But up to now excellent. Seems to work flawlessly. priced simply dummy text of the printing and typesetting industry.',
      image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
    },
    {
      name: 'Jay Shah',
      role: 'Founder at Icomatic Pvt Ltd',
      text: 'Easy to use, reasonably priced simply dummy text of the printing and typesetting industry. Quidam lisque persius interesset his et, in quot quidam possim iriure.',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
    },
    {
      name: 'Patrick Cary',
      role: 'Freelancer from USA',
      text: 'I am happy Working with printing and typesetting industry. Quidam lisque persius interesset his et, in quot quidam possim iriure.',
      image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
    },
    {
        name: 'Chris Tom',
        role: 'User from UK',
        text: 'I have used them twice now. Good rates, very efficient service and priced simply dummy text of the printing and typesetting industry quidam interesset his et. Excellent.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
    }
  ];

  return (
    <section id="testimonial" className="bg-dark-secondary text-white" style={{ backgroundColor: '#212529' }}>
      <Container>
        <div className="section-title">
          <p>Client Speak</p>
          <h2>Testimonial</h2>
        </div>
        
        <Row>
          {testimonials.map((item, index) => (
            <Col md={6} key={index} className="mb-4">
              <Card className="bg-dark border-0 h-100 p-4 rounded shadow-sm">
                <Card.Body>
                  <div className="d-flex align-items-center mb-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="rounded-circle me-3" 
                      style={{ width: '65px', height: '65px', objectFit: 'cover' }}
                    />
                    <div>
                      <h5 className="mb-1 text-white">{item.name}</h5>
                      <p className="text-white-50 mb-0 small">{item.role}</p>
                    </div>
                  </div>
                  <Card.Text className="text-white-50 fst-italic">
                    "{item.text}"
                  </Card.Text>
                  <div className="text-warning mt-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="small me-1" />
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;
