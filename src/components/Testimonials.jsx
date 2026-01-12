import { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Amit Kumar',
      role: 'BPSC 67th Selected (SDM)',
      avatar: '👨‍💼',
      rating: 5,
      text: 'BiharExamo के notes और mock tests ने मेरी BPSC preparation का level बदल दिया। PT और Mains दोनों में top किया। बेस्ट प्लेटफॉर्म for Bihar exams!',
      exam: 'BPSC',
    },
    {
      id: 2,
      name: 'Priya Kumari',
      role: 'BSSC CGL 3 Selected',
      avatar: '👩‍💼',
      rating: 5,
      text: 'मात्र ₹99 में इतना quality content मिलना मुश्किल है। MCQ Bank और PYQ papers बहुत helpful रहे। Thank you BiharExamo team!',
      exam: 'BSSC',
    },
    {
      id: 3,
      name: 'Rajan Singh',
      role: 'Bihar Police SI Selected',
      avatar: '👨‍🎓',
      rating: 5,
      text: 'Bihar Police की तैयारी के लिए सबसे अच्छा platform। Physical test से लेकर written exam तक सब कुछ covered है। अब मैं Bihar Police में SI हूं!',
      exam: 'Police',
    },
    {
      id: 4,
      name: 'Neha Sharma',
      role: 'Bihar STET Paper 1 Selected',
      avatar: '👩‍🏫',
      rating: 5,
      text: 'Teacher exam preparation के लिए perfect। CDP और Pedagogy के notes इतने clear थे कि एक बार पढ़ने से याद हो गया। Highly recommended!',
      exam: 'STET',
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span>Success Stories</span>
          <h2>Bihar Exam Toppers</h2>
          <p>Join 25,000+ students who cleared Bihar exams with BiharExamo</p>
        </div>

        <div className="testimonials-wrapper">
          <div className="testimonials-slider">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card glass-card ${index === activeIndex ? 'active' : ''}`}
                style={{
                  transform: `translateX(${(index - activeIndex) * 110}%)`,
                  opacity: index === activeIndex ? 1 : 0.3,
                  scale: index === activeIndex ? 1 : 0.9,
                }}
              >
                <div className="quote-icon">"</div>
                
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>

                <p className="testimonial-text">{testimonial.text}</p>

                <div className="testimonial-author">
                  <span className="author-avatar">{testimonial.avatar}</span>
                  <div className="author-info">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                  <span className="exam-badge">{testimonial.exam}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="slider-controls">
            <button className="slider-btn" onClick={prevTestimonial} aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            
            <div className="slider-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button className="slider-btn" onClick={nextTestimonial} aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
