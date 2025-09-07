import '../styles/components/footer.css';
import { Link } from 'react-router-dom'; 


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h2>FutureGuide</h2>
          <p>Find Your Future.</p>
          <p>Build Your Path.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/careers">Explore Careers</Link>
          <Link to="/quiz">Guidance Quiz</Link>
          <Link to="/Universities">Universities</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="developer-section">
          <img src="/images/logo.jpg" alt="Cipher's Den Logo" className="developer-logo" />
          <div className="developer-info">
            <span className="designer-text">Developed by</span>
            <span className="company-name">Cipher's Den</span>
            <span className="tagline">Future Tech Leaders</span>
          </div>
        </div>
      </div>
      <div id="allRightsReserved">
        © {new Date().getFullYear()} FutureGuide. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
