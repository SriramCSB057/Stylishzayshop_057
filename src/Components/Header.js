import React,{useState,useEffect}from 'react';
import { Link } from 'react-router-dom';
import {  FaCartArrowDown, FaUser} from "react-icons/fa6";
import { Navbar, Nav, Container , NavDropdown} from "react-bootstrap";
import logo from '../assets/img/main-logo.png';
// import img from '../assets/img/online-shopping.png';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Style.css';

const Header = () => {
  const [show, setShow] = useState();
  const[shows,setShows]= useState();
    const [time, setTime] = useState(new Date());
      useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const Time = (date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
   const formattedDate = date.toLocaleDateString([], {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });

  return `${hours}:${minutes}:${seconds} : ${formattedDate}`;
  };
  return (
    <>
         <section id="header" className="bg-light">
      <Navbar expand="lg" className="bg-light">
           <li className="list" style={{ marginRight: "15px", fontFamily: "'Bungee Inline', sans-serif;", fontWeight:"bolder", fontSize: "15px" }}>
            {Time(time)} </li>
        <Container className="d-flex align-items-center justify-content-between">
          <Navbar.Brand as={Link} to="/" className="logo">
            <img src={logo} alt="logo" className="img my-2" />
          </Navbar.Brand>
          <Navbar.Toggle className="navbar-menu"/>

          <Navbar.Collapse id="navbar-menu">
            <Nav className="icon mx-auto  d-flex align-items-start">
              <Nav.Link as={Link} to="/" className="icon text-dark mx-2" >
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about" className="icon text-dark mx-2"  >
                About
              </Nav.Link>
                 <NavDropdown
        title="Shop" as={Link} to="/shop"
        id="shop-dropdown"
        className= "icon mx-2"
        show={show}
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        <NavDropdown.Item as={Link} to="/watch">
          Watch
        </NavDropdown.Item>
        <NavDropdown.Item as={Link} to="/shoe">
          Shoe
        </NavDropdown.Item>
      </NavDropdown>
              <Nav.Link as={Link} to="/contact" className="icon text-dark mx-2">
                Contact
              </Nav.Link>
            </Nav>
            <Nav className="ms-auto d-flex flex-row align-items-start">
         <Nav.Link className="mx-2 text-dark d-flex align-items-center">

      {/* Search Icon */}
      <i
        className="icon bi bi-search me-2"
        onClick={() => setShows(true)}
        style={{ cursor: "pointer", fontSize: "20px" }}
      ></i>
      {shows && (
        <input
          type="text"
          autoFocus
          onBlur={() => setShows(false)}  // Hides when clicked outside
          className="search-input"
          placeholder="Search..."
          style={{
            border: "1px solid #ccc",
            borderRadius: "5px",
            padding: "5px 10px",
          }}
        />
      )}
    </Nav.Link>
              <Nav.Link as={Link} to="/cart" className="mx-2 text-dark">
                <FaCartArrowDown style={{ color: "black" }} className="icon"/>
              </Nav.Link>
              <Nav.Link  as={Link} to="/form" className="mx-2 text-dark">
                <FaUser className=" icon "/>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </section>
    </>
 );
};

export default Header;
