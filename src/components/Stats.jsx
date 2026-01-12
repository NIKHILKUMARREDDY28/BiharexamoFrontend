import { useState, useEffect, useRef } from 'react';
import './Stats.css';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { icon: '👨‍🎓', value: 50000, suffix: '+', label: 'Students Enrolled' },
    { icon: '📚', value: 500, suffix: '+', label: 'Study Materials' },
    { icon: '🏆', value: 98, suffix: '%', label: 'Success Rate' },
    { icon: '👨‍🏫', value: 50, suffix: '+', label: 'Expert Teachers' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card glass-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-content">
                <span className="stat-number">
                  {isVisible ? (
                    <Counter end={stat.value} suffix={stat.suffix} />
                  ) : (
                    '0' + stat.suffix
                  )}
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Animated Counter Component
const Counter = ({ end, suffix, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <>
      {count.toLocaleString()}{suffix}
    </>
  );
};

export default Stats;
