import { NavLink, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyle = {
    transition: 'all 0.3s ease-in-out',
    height: isScrolled ? '60px' : '100px',
    paddingTop: isScrolled ? '5px' : '15px',
    paddingBottom: isScrolled ? '5px' : '15px',
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={navStyle}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">START FRAMEWORK</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink 
                to="/about" 
                className={({ isActive }) => 
                  "nav-link fw-bold mx-2" + (isActive ? " active" : "")
                }
              >
                ABOUT
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/portfolio" 
                className={({ isActive }) => 
                  "nav-link fw-bold mx-2" + (isActive ? " active" : "")
                }
              >
                PORTFOLIO
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/contact" 
                className={({ isActive }) => 
                  "nav-link fw-bold mx-2" + (isActive ? " active" : "")
                }
              >
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}