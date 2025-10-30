import React, { useState, } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import LoginModal from "./LoginModal";
import { useNavigate } from "react-router";

const Navigation = () => {
  let navigate = useNavigate();

  const [loginModalShow, setLoginModalShow] = useState(false);

  const handleLoginModalOpen = () => setLoginModalShow(true);
  const handleLoginModalClose = () => setLoginModalShow(false);

  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand onClick={() => navigate("/")} title="Home">
          VidHub
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/movie")}>Shop</Nav.Link>
            <Nav.Link onClick={() => navigate("/live")}>On Air</Nav.Link>
            <NavDropdown title="Your Stash" id="collapsible-nav-dropdown">
              <NavDropdown.Item onClick={() => navigate("/purchase")}>
                Purchased Films
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/purchaseinfo")}>
                Purchase History
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/rental")}>
                Rented Films
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/rentinfo")}>
                Rent History
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Profile" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">User Info</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">Settings</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">
                Manage Accounts
              </NavDropdown.Item>
              <NavDropdown.Divider></NavDropdown.Divider>
              <NavDropdown.Item onClick={handleLoginModalOpen}>
                Sign In
              </NavDropdown.Item>
              <LoginModal show={loginModalShow} onHide={handleLoginModalClose} />
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link href="#help">Help</Nav.Link>
            <Nav.Link eventKey={2} href="#about">
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
