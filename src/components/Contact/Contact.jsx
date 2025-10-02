import React from "react";
import "./Contact.css"; // Make sure to update CSS
import logo from "../../assets/logo.png";


const Contact = () => {
  return (
    <footer className="footer-section">
      <div id="Contact" className="footer-container">
        {/* Branding */}
        <div className="footer-column footer-branding">
  <img src={logo} alt="SNS-FASHIONS Logo" className="footer-logo" />
  <h2 className="footer-brand">SNS-FASHIONS</h2>
  <p>"Not just clothes- It's a style"</p>
</div>


        {/* Contact Info */}
        <div className="footer-column">
          <h3>Contact</h3>
          <p>Email: sns.fashions2025@gmail.com</p>
          <p>Mobile: +919063210820</p>
        </div>

        {/* Social Links */}
        <div className="footer-column">
          <h3>Follow Us</h3>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/sns-fashions-b45834382" target="_blank" rel="noopener noreferrer">in</a>
            <a href="https://wa.me/919063210820" target="_blank" rel="noopener noreferrer">wa</a>
            <a href="https://www.instagram.com/sns_fashions/" target="_blank" rel="noopener noreferrer">In</a>
            <a href="mailto:sns.fashions2025@gmail.com">✉</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 SNS-FASHIONS. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Contact;
