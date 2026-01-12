import './Footer.css';

const Footer = () => {
  const footerLinks = {
    exams: [
      { name: 'BPSC', href: '#' },
      { name: 'BSSC CGL', href: '#' },
      { name: 'BTSC', href: '#' },
      { name: 'Bihar Police', href: '#' },
      { name: 'Bihar STET', href: '#' },
    ],
    resources: [
      { name: 'PDF Notes', href: '#' },
      { name: 'Mock Tests', href: '#' },
      { name: 'PYQ Papers', href: '#' },
      { name: 'Current Affairs', href: '#' },
      { name: 'Video Lectures', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Contact', href: '#contact' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Refund Policy', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Instagram', icon: '📸', href: '#' },
    { name: 'YouTube', icon: '▶️', href: '#' },
    { name: 'Telegram', icon: '✈️', href: '#' },
  ];

  return (
    <footer id="contact" className="footer">
      {/* CTA Section */}
      <div className="footer-cta">
        <div className="container">
          <div className="cta-card glass-card">
            <div className="cta-content">
              <h2>Start Your Bihar Exam Journey Today!</h2>
              <p>Join 1 Lakh+ students preparing with BiharExamo. Free resources available!</p>
            </div>
            <div className="cta-actions">
              <button className="btn btn-primary">Get Started Free</button>
              <button className="btn btn-secondary">Download App</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-brand">
              <a href="#home" className="logo">
                <span className="logo-icon">📚</span>
                <span className="logo-text">
                  Bihar<span className="text-gradient">Examo</span>
                </span>
              </a>
              <p>
                Bihar's most trusted platform for government exam preparation. 
                Quality content at affordable prices. सरकारी नौकरी पाने का सही रास्ता।
              </p>
              
              {/* Newsletter */}
              <div className="newsletter">
                <h4>Subscribe for Updates</h4>
                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="Enter your email" required />
                  <button type="submit" className="btn btn-primary">Subscribe</button>
                </form>
              </div>
            </div>

            {/* Links Sections */}
            <div className="footer-links-section">
              <h4>Bihar Exams</h4>
              <ul>
                {footerLinks.exams.map((link) => (
                  <li key={link.name}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-section">
              <h4>Resources</h4>
              <ul>
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-section">
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
              <h4 style={{ marginTop: '24px' }}>Legal</h4>
              <ul>
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>© 2026 BiharExamo. All rights reserved. Made with ❤️ in Bihar</p>
            
            <div className="social-links">
              {socialLinks.map((social) => (
                <a 
                  key={social.name} 
                  href={social.href}
                  className="social-link"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
