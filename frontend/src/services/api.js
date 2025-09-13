const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Notification endpoints
  async getNotifications(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/notifications?${queryString}` : '/notifications';
    return this.request(endpoint);
  }

  async getNotification(id) {
    return this.request(`/notifications/${id}`);
  }

  async createNotification(data) {
    return this.request('/notifications', {
      method: 'POST',
      body: data,
    });
  }

  async updateNotification(id, data) {
    return this.request(`/notifications/${id}`, {
      method: 'PUT',
      body: data,
    });
  }

  async deleteNotification(id) {
    return this.request(`/notifications/${id}`, {
      method: 'DELETE',
    });
  }

  async markAsRead(id) {
    return this.request(`/notifications/${id}/read`, {
      method: 'PATCH',
    });
  }

  async markAsUnread(id) {
    return this.request(`/notifications/${id}/unread`, {
      method: 'PATCH',
    });
  }

  async archiveNotification(id) {
    return this.request(`/notifications/${id}/archive`, {
      method: 'PATCH',
    });
  }

  async getNotificationStats() {
    return this.request('/notifications/stats');
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export default new ApiService();