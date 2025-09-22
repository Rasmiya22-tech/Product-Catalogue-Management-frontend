import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { Basket, PersonCircle } from "react-bootstrap-icons";
import "./Navbar.css";




const AppNavbar = () => {
  return (
    <Navbar className="modern-navbar px-3 py-2" variant="dark" fixed="top">
      <Container fluid className="d-flex justify-content-between align-items-center">
        {/* Brand / Logo */}
        <Navbar.Brand className="d-flex align-items-center navbar-logo">
          <Basket className="brand-icon" />
          <span className="brand-text">Trendify</span>
        </Navbar.Brand>

        {/* Profile on the right (static) */}
        <div className="profile-display d-flex align-items-center">
          <PersonCircle className="profile-icon me-1" />
          <span className="profile-text">Admin</span>
        </div>
      </Container>
    </Navbar>
  )
}

export default AppNavbar;

