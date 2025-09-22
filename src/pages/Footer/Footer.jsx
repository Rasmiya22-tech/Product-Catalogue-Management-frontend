import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { GeoAlt, Envelope, Telephone } from "react-bootstrap-icons";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">
          {/* Column 1 - Brand */}
          <Col md={4} sm={12} className="text-center text-md-start">
            <h4 className="footer-title text-center text-md-start">
              Trendify
            </h4>
            <p className="footer-text">
              Manage & Explore your products easily with our modern catalog.
            </p>
          </Col>

          {/* Column 2 - Links */}
          <Col md={4} sm={6} className="text-center text-md-start">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="/add-product">Add Product</a></li>
              <li><a href="/">View Products</a></li>

            </ul>
          </Col>

          {/* Column 3 - Contact */}
          <Col md={4} sm={6} className="text-center text-md-start">
            <h5 className="footer-heading">Contact</h5>
            <p className="footer-text d-flex align-items-center">
              <GeoAlt className="me-2 footer-contact-icon" /> Colombo, Sri Lanka
            </p>
            <p className="footer-text d-flex align-items-center">
              <Envelope className="me-2 footer-contact-icon" /> arasmiya77@gmail.com
            </p>
            <p className="footer-text d-flex align-items-center">
              <Telephone className="me-2 footer-contact-icon" /> +94 77 156 3694
            </p>
          </Col>
        </Row>

        <hr className="footer-divider" />
        <Row>
          <Col className="text-center">
            <p className="footer-bottom mb-0">
              © {new Date().getFullYear()} Trendify. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
