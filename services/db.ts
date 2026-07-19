import * as mock from './mockData';

// Helper to check if running in client browser
const isClient = typeof window !== 'undefined';

function getStorageItem<T>(key: string, defaultValue: T): T {
  if (!isClient) return defaultValue;
  const stored = localStorage.getItem(`yuktajobx_${key}`);
  if (stored) {
    try {
      return JSON.parse(stored) as T;
    } catch {
      return defaultValue;
    }
  }
  // Initialize with seed data
  setStorageItem(key, defaultValue);
  return defaultValue;
}

function setStorageItem<T>(key: string, value: T): void {
  if (isClient) {
    localStorage.setItem(`yuktajobx_${key}`, JSON.stringify(value));
  }
}

export const db = {
  getUsers: () => getStorageItem<mock.User[]>('users', mock.INITIAL_USERS),
  setUsers: (users: mock.User[]) => setStorageItem('users', users),

  getProfiles: () => getStorageItem<mock.Profile[]>('profiles', mock.INITIAL_PROFILES),
  setProfiles: (profiles: mock.Profile[]) => setStorageItem('profiles', profiles),

  getCompanies: () => getStorageItem<mock.Company[]>('companies', mock.INITIAL_COMPANIES),
  setCompanies: (companies: mock.Company[]) => setStorageItem('companies', companies),

  getJobs: () => getStorageItem<mock.Job[]>('jobs', mock.INITIAL_JOBS),
  setJobs: (jobs: mock.Job[]) => setStorageItem('jobs', jobs),

  getApplications: () => getStorageItem<mock.Application[]>('applications', mock.INITIAL_APPLICATIONS),
  setApplications: (applications: mock.Application[]) => setStorageItem('applications', applications),

  getSavedJobs: () => getStorageItem<mock.SavedJob[]>('saved_jobs', []),
  setSavedJobs: (savedJobs: mock.SavedJob[]) => setStorageItem('saved_jobs', savedJobs),

  getInterviews: () => getStorageItem<mock.Interview[]>('interviews', mock.INITIAL_INTERVIEWS),
  setInterviews: (interviews: mock.Interview[]) => setStorageItem('interviews', interviews),

  getMessages: () => getStorageItem<mock.Message[]>('messages', mock.INITIAL_MESSAGES),
  setMessages: (messages: mock.Message[]) => setStorageItem('messages', messages),

  getNotifications: () => getStorageItem<mock.Notification[]>('notifications', mock.INITIAL_NOTIFICATIONS),
  setNotifications: (notifications: mock.Notification[]) => setStorageItem('notifications', notifications),

  getBlogs: () => getStorageItem<mock.Blog[]>('blogs', mock.INITIAL_BLOGS),
  getFAQs: () => getStorageItem<mock.FAQ[]>('faqs', mock.INITIAL_FAQS)
};

// Seed utility (optional reset)
export const resetDatabase = () => {
  if (isClient) {
    localStorage.removeItem('yuktajobx_users');
    localStorage.removeItem('yuktajobx_profiles');
    localStorage.removeItem('yuktajobx_companies');
    localStorage.removeItem('yuktajobx_jobs');
    localStorage.removeItem('yuktajobx_applications');
    localStorage.removeItem('yuktajobx_saved_jobs');
    localStorage.removeItem('yuktajobx_interviews');
    localStorage.removeItem('yuktajobx_messages');
    localStorage.removeItem('yuktajobx_notifications');
    window.location.reload();
  }
};
