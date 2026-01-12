import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      {/* Animated Background */}
      <div className="hero-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="grid-pattern"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <span className="badge badge-primary animate-fadeInUp">
            🏆 Bihar's Most Trusted Exam Platform
          </span>
          
          <h1 className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Crack Bihar
            <span className="text-gradient"> Government Exams</span>
            <br />in First Attempt
          </h1>
          
          <p className="hero-description animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            Complete preparation for BPSC, BSSC, BTSC, Bihar Police, Bihar Teacher & more.
            Join 1 Lakh+ students who cracked Bihar exams with our study materials.
          </p>
          
          <div className="hero-cta animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            <button className="btn btn-primary">
              <span>Explore Courses</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn btn-secondary">
              <span>📥</span>
              <span>Free PDF Notes</span>
            </button>
          </div>

          <div className="hero-features animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>10,000+ MCQs</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Bihar PYQ Papers</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Hindi Medium</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <div className="hero-card glass-card">
            <div className="hero-card-header">
              <span className="badge badge-success">🔥 TRENDING</span>
              <span>BPSC 70th Batch Open</span>
            </div>
            <div className="hero-card-stats">
              <div className="stat-item">
                <span className="stat-value">1L+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">95%</span>
                <span className="stat-label">Success</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">500+</span>
                <span className="stat-label">Courses</span>
              </div>
            </div>
            <div className="hero-card-exams">
              <span className="exam-tag">BPSC</span>
              <span className="exam-tag">BSSC</span>
              <span className="exam-tag">BTSC</span>
              <span className="exam-tag">Bihar Police</span>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="floating-badge badge-1 glass-card">
            <span>🎯</span> 
            <div>
              <strong>25K+</strong>
              <span>Selected</span>
            </div>
          </div>
          
          <div className="floating-badge badge-2 glass-card">
            <span>⭐</span>
            <div>
              <strong>4.9/5</strong>
              <span>Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
