export const API_URLS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REGISTER: '/api/auth/register',
    RESET: '/api/auth/reset-password',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
  },

  // Reports
  REPORTS: {
    GENERATE: '/api/reports/generate',
    DOWNLOAD: '/api/reports/download',
    LIST: '/api/reports/list',
  },

  // Settings
  SETTINGS: {
    GET: '/api/settings',
    UPDATE: '/api/settings/update',
  },
};
