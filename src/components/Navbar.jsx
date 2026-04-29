import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple ScrollSpy
      const sections = ['home', 'about', 'services', 'resume', 'skills', 'portfolio', 'testimonial', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Services', to: 'services' },
    { name: 'Resume', to: 'resume' },
    { name: 'Skills', to: 'skills' },
    { name: 'Portfolio', to: 'portfolio' },
    { name: 'Testimonial', to: 'testimonial' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`transition-all duration-300 ${scrolled ? 'bg-dark shadow-lg' : 'bg-transparent'}`}
      style={{
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(17, 20, 24, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        padding: scrolled ? '10px 0' : '20px 0'
      }}
      variant="dark"
    >
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-3 text-white">
          RAJAT
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.name}
                href={`#${link.to}`}
                className={`mx-2 ${activeSection === link.to ? 'active text-primary' : 'text-white'}`}
                style={{
                  fontWeight: 500,
                  position: 'relative'
                }}
              >
                {link.name}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
