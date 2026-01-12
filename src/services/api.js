import config from '../config/api';

/**
 * BiharExamo API Service
 * Handles all communication with the backend
 */

class ApiService {
  constructor() {
    this.baseUrl = config.apiUrl;
  }

  /**
   * Generic fetch wrapper with error handling
   */
  async request(url, options = {}) {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'API request failed');
      }

      return { success: true, data };
    } catch (error) {
      console.error('API Error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== Health Check ====================
  async checkHealth() {
    return this.request(config.endpoints.health);
  }

  async getDetailedHealth() {
    return this.request(config.endpoints.healthCheck);
  }

  // ==================== Courses ====================
  async getCourses(category = null) {
    let url = config.endpoints.courses;
    if (category && category !== 'all') {
      url += `?category=${category}`;
    }
    return this.request(url);
  }

  async getCourseById(courseId) {
    return this.request(`${config.endpoints.courses}/${courseId}`);
  }

  async getCoursesByCategory(category) {
    return this.request(`${config.endpoints.courses}/category/${category}`);
  }

  async enrollCourse(courseId) {
    return this.request(`${config.endpoints.courses}/${courseId}/enroll`, {
      method: 'POST',
    });
  }

  // ==================== Authentication ====================
  async register(userData) {
    return this.request(config.endpoints.auth.register, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    return this.request(config.endpoints.auth.login, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async logout() {
    return this.request(config.endpoints.auth.logout, {
      method: 'POST',
    });
  }

  async getCurrentUser() {
    return this.request(config.endpoints.auth.me);
  }

  // ==================== Payments ====================
  async createOrder(courseId, amount) {
    return this.request(config.endpoints.payments.createOrder, {
      method: 'POST',
      body: JSON.stringify({ course_id: courseId, amount }),
    });
  }

  async verifyPayment(paymentData) {
    return this.request(config.endpoints.payments.verifyPayment, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }
}

// Export singleton instance
const apiService = new ApiService();
export default apiService;
