import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [active, setActive] = useState('Home'); // Track active section

  const navItems = [
    { name: 'Home', id: 'Home' },
    { name: 'About', id: 'About' },
    { name: 'Connect with us', id: 'Cards' },
    { name: 'Our Team', id: 'Team' },
    { name: 'Contact', id: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);

      // Optional: auto-detect active section while scrolling
      navItems.forEach(item => {
        const section = document.getElementById(item.id);
        if (section) {
          const top = section.offsetTop - 100; // adjust for navbar height
          const bottom = top + section.offsetHeight;
          if (window.scrollY >= top && window.scrollY < bottom) {
            setActive(item.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (id) => {
    setActive(id); // set clicked section as active
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={logo} alt="Logo" className="logo" />
      <ul>
        {navItems.map((item) => (
          <li
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={active === item.id ? 'active' : ''}
          >
            {
              item.name
            }
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
