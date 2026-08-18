import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Placement Management System</h4>
          <p>Connecting students with top enterprise recruiters and career opportunities.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/student-login">Student Login</a></li>
            <li><a href="/admin-login">Admin Portal</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Information</h4>
          <p>Email: placement@college.edu</p>
          <p>Phone: +91 462 234 5678</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Mepco Schlenk Engineering College. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;