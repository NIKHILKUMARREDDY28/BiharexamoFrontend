import { useState, useEffect } from 'react';
import './Courses.css';
import apiService from '../services/api';

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    { id: 'all', name: 'All Courses', icon: '📚' },
    { id: 'bpsc', name: 'BPSC', icon: '🏛️' },
    { id: 'bssc', name: 'BSSC', icon: '📋' },
    { id: 'btsc', name: 'BTSC', icon: '🔧' },
    { id: 'police', name: 'Bihar Police', icon: '👮' },
    { id: 'teacher', name: 'Teacher', icon: '👨‍🏫' },
  ];

  // Fallback data for when API is not available
  const fallbackCourses = [
    {
      id: 1,
      title: 'BPSC 70th Complete Course 2026',
      category: 'bpsc',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop',
      original_price: 2999,
      discount_price: 499,
      discount_percent: 83,
      students_enrolled: 45000,
      rating: 4.9,
      features: ['Prelims + Mains', 'PT+Mains Notes', 'Mock Tests'],
      badge: 'Bestseller',
    },
    {
      id: 2,
      title: 'BSSC CGL 4 E-Book PDF 2026',
      category: 'bssc',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop',
      original_price: 399,
      discount_price: 99,
      discount_percent: 75,
      students_enrolled: 32000,
      rating: 4.8,
      features: ['8000+ MCQs', 'PYQ Papers', 'Hindi Medium'],
      badge: 'Hot',
    },
    {
      id: 3,
      title: 'Bihar Police Constable 2026',
      category: 'police',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop',
      original_price: 599,
      discount_price: 149,
      discount_percent: 75,
      students_enrolled: 28000,
      rating: 4.7,
      features: ['GK/GS', 'Maths', 'Physical Prep'],
      badge: 'New',
    },
    {
      id: 4,
      title: 'BTSC JE Civil E-Book PDF',
      category: 'btsc',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop',
      original_price: 499,
      discount_price: 99,
      discount_percent: 80,
      students_enrolled: 12000,
      rating: 4.9,
      features: ['Technical', '3000+ MCQs', 'Previous Papers'],
      badge: 'Popular',
    },
    {
      id: 5,
      title: 'Bihar STET Paper 1 & 2',
      category: 'teacher',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=250&fit=crop',
      original_price: 999,
      discount_price: 199,
      discount_percent: 80,
      students_enrolled: 18000,
      rating: 4.8,
      features: ['CDP', 'Pedagogy', 'Subject Wise'],
      badge: 'Bestseller',
    },
    {
      id: 6,
      title: 'Bihar D.El.Ed Entrance 2026',
      category: 'teacher',
      image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400&h=250&fit=crop',
      original_price: 299,
      discount_price: 49,
      discount_percent: 84,
      students_enrolled: 22000,
      rating: 4.6,
      features: ['Complete Syllabus', '30 Mock Sets', 'PYQ'],
      badge: null,
    },
  ];

  useEffect(() => {
    fetchCourses();
  }, [activeCategory]);

  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiService.getCourses(activeCategory);
      
      if (result.success && result.data.length > 0) {
        // Map API response to component format
        const mappedCourses = result.data.map(course => ({
          ...course,
          image: `https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop`,
          discount: course.discount_percent,
          students: course.students_enrolled,
          badge: course.id <= 2 ? 'Bestseller' : course.id <= 4 ? 'Popular' : null,
        }));
        setCourses(mappedCourses);
      } else {
        // Use fallback data when API is not available
        console.log('Using fallback courses data');
        const filtered = activeCategory === 'all' 
          ? fallbackCourses 
          : fallbackCourses.filter(c => c.category === activeCategory);
        setCourses(filtered);
      }
    } catch (err) {
      console.error('Failed to fetch courses:', err);
      // Use fallback on error
      const filtered = activeCategory === 'all' 
        ? fallbackCourses 
        : fallbackCourses.filter(c => c.category === activeCategory);
      setCourses(filtered);
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = async (course) => {
    try {
      const result = await apiService.createOrder(course.id, course.discount_price || course.discountPrice);
      if (result.success) {
        alert(`Order created! Order ID: ${result.data.order_id}\nAmount: ₹${course.discount_price || course.discountPrice}`);
      } else {
        alert('Order creation failed. Please try again.');
      }
    } catch (err) {
      alert('Error creating order. Please try again.');
    }
  };

  return (
    <section id="courses" className="courses-section">
      <div className="container">
        <div className="section-header">
          <span>Popular Courses</span>
          <h2>Bihar Exam Preparation</h2>
          <p>Complete study materials for all Bihar Government Exams at affordable prices</p>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-state">
            <div className="loader"></div>
            <p>Loading courses...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-state">
            <p>⚠️ {error}</p>
            <button onClick={fetchCourses} className="btn btn-secondary btn-sm">
              Try Again
            </button>
          </div>
        )}

        {/* Courses Grid */}
        {!loading && !error && (
          <div className="courses-grid">
            {courses.map((course, index) => (
              <div 
                key={course.id} 
                className="course-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="course-image">
                  <img src={course.image} alt={course.title} loading="lazy" />
                  {course.badge && (
                    <span className={`course-badge badge-${course.badge.toLowerCase()}`}>
                      {course.badge}
                    </span>
                  )}
                  <span className="discount-badge">
                    -{course.discount || course.discount_percent}%
                  </span>
                </div>
                
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  
                  <div className="course-features">
                    {course.features.map((feature, i) => (
                      <span key={i} className="feature-tag">{feature}</span>
                    ))}
                  </div>

                  <div className="course-meta">
                    <div className="meta-item">
                      <span>⭐</span>
                      <span>{course.rating}</span>
                    </div>
                    <div className="meta-item">
                      <span>👥</span>
                      <span>
                        {(course.students || course.students_enrolled || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="course-footer">
                    <div className="price-section">
                      <span className="current-price">
                        ₹{course.discount_price || course.discountPrice}
                      </span>
                      <span className="original-price">
                        ₹{course.original_price || course.originalPrice}
                      </span>
                    </div>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleBuyNow(course)}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="view-all-wrapper">
          <button className="btn btn-secondary">
            View All Courses
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
