import api from './api';

export const taskService = {
  getTasks: async () => {
    const { data } = await api.get('/tasks');
    return data.tasks;
  },

  getTask: async (id) => {
    const { data } = await api.get(`/tasks/${id}`);
    return data.task;
  },

  completeTask: async (id) => {
    const { data } = await api.post(`/tasks/${id}/complete`);
    return data;
  },

  getTaskHistory: async () => {
    const { data } = await api.get('/tasks/history');
    return data.tasks;
  }
};

export const paymentService = {
  getPaymentHistory: async () => {
    const { data } = await api.get('/payments/history');
    return data.payments;
  },

  upgradeLevel: async (levelNumber, paymentMethodId) => {
    const { data } = await api.post('/payments/upgrade-level', {
      levelNumber,
      paymentMethodId
    });
    return data;
  },

  requestWithdrawal: async (amount) => {
    const { data } = await api.post('/payments/withdraw', { amount });
    return data;
  }
};

export const userService = {
  getProfile: async () => {
    const { data } = await api.get('/users/profile');
    return data.user;
  },

  updateProfile: async (profileData) => {
    const { data } = await api.put('/users/profile', profileData);
    return data.user;
  },

  getDashboard: async () => {
    const { data } = await api.get('/users/dashboard');
    return data.dashboard;
  },

  getEarnings: async (period = 30) => {
    const { data } = await api.get(`/users/earnings?period=${period}`);
    return data;
  },

  completeInternship: async () => {
    const { data } = await api.post('/users/complete-internship');
    return data;
  }
};

export const referralService = {
  getMyReferrals: async () => {
    const { data } = await api.get('/referrals/my-referrals');
    return data;
  },

  getBonusHistory: async () => {
    const { data } = await api.get('/referrals/bonus-history');
    return data;
  },

  generateReferralLink: async () => {
    const { data } = await api.post('/referrals/generate');
    return data;
  },

  trackReferral: async (referralCode, newUserId) => {
    const { data } = await api.post('/referrals/track', {
      referralCode,
      newUserId
    });
    return data;
  }
};
