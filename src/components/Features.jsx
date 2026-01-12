import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '📖',
      title: 'Quality Content',
      description: 'Expert-curated study materials with updated syllabus and exam patterns for maximum success.',
      color: '#6C63FF',
    },
    {
      icon: '👨‍🏫',
      title: 'Expert Faculty',
      description: '50+ experienced educators with proven track record of producing toppers every year.',
      color: '#00D9FF',
    },
    {
      icon: '💰',
      title: 'Affordable Pricing',
      description: 'Premium quality education at pocket-friendly prices. Best value for your investment.',
      color: '#FF6B6B',
    },
    {
      icon: '🎯',
      title: 'Exam-Focused',
      description: 'Targeted preparation with previous year papers and pattern-based mock tests.',
      color: '#FF9F43',
    },
    {
      icon: '📱',
      title: '24/7 Access',
      description: 'Learn anytime, anywhere with our mobile-friendly platform. Offline downloads available.',
      color: '#00D964',
    },
    {
      icon: '🏆',
      title: 'Proven Results',
      description: '98% success rate with 10,000+ selections in various government examinations.',
      color: '#9B59B6',
    },
  ];

  return (
    <section id="features" className="features-section">
      <div className="features-bg">
        <div className="gradient-line line-1"></div>
        <div className="gradient-line line-2"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <span>Why Choose Us</span>
          <h2>Everything You Need to Succeed</h2>
          <p>We provide comprehensive support to help you achieve your dream government job</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                '--feature-color': feature.color 
              }}
            >
              <div className="feature-icon-wrapper">
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
