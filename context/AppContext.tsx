'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '@/services/db';
import { aiService } from '@/services/ai';
import * as mock from '@/services/mockData';

interface AppContextType {
  currentUser: mock.User | null;
  currentRole: mock.User['role'];
  userProfile: mock.Profile | null;
  companies: mock.Company[];
  jobs: mock.Job[];
  applications: mock.Application[];
  savedJobs: mock.SavedJob[];
  interviews: mock.Interview[];
  messages: mock.Message[];
  notifications: mock.Notification[];
  blogs: mock.Blog[];
  faqs: mock.FAQ[];
  
  // Actions
  login: (email: string, passwordHash: string) => boolean;
  logout: () => void;
  registerUser: (email: string, passwordHash: string, role: mock.User['role']) => boolean;
  switchRole: (role: mock.User['role']) => void;
  updateProfile: (updated: Partial<mock.Profile>) => void;
  
  // Job actions
  createJob: (jobData: Omit<mock.Job, 'id' | 'createdAt' | 'status' | 'verified'>) => mock.Job;
  updateJob: (jobId: string, updates: Partial<mock.Job>) => void;
  deleteJob: (jobId: string) => void;
  toggleSaveJob: (jobId: string) => void;
  
  // Application actions
  applyToJob: (jobId: string, resumeUrl: string, coverLetter: string) => Promise<mock.Application>;
  updateApplicationStatus: (appId: string, newStatus: mock.Application['status'], notes?: string) => void;
  
  // Interview actions
  scheduleInterview: (appId: string, title: string, scheduledAt: string, location: string, meetingLink?: string) => mock.Interview;
  
  // Messenger actions
  sendMessage: (receiverId: string, content: string) => void;
  markNotificationsAsRead: () => void;
  
  // Admin actions
  verifyCompany: (companyId: string) => void;
  verifyJob: (jobId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<mock.User | null>(null);
  const [currentRole, setCurrentRole] = useState<mock.User['role']>('GUEST');
  const [userProfile, setUserProfile] = useState<mock.Profile | null>(null);
  
  const [companies, setCompanies] = useState<mock.Company[]>([]);
  const [jobs, setJobs] = useState<mock.Job[]>([]);
  const [applications, setApplications] = useState<mock.Application[]>([]);
  const [savedJobs, setSavedJobs] = useState<mock.SavedJob[]>([]);
  const [interviews, setInterviews] = useState<mock.Interview[]>([]);
  const [messages, setMessages] = useState<mock.Message[]>([]);
  const [notifications, setNotifications] = useState<mock.Notification[]>([]);
  const [blogs, setBlogs] = useState<mock.Blog[]>([]);
  const [faqs, setFaqs] = useState<mock.FAQ[]>([]);

  // Load database from localStorage on mount
  useEffect(() => {
    setCompanies(db.getCompanies());
    setJobs(db.getJobs());
    setApplications(db.getApplications());
    setSavedJobs(db.getSavedJobs());
    setInterviews(db.getInterviews());
    setMessages(db.getMessages());
    setNotifications(db.getNotifications());
    setBlogs(db.getBlogs());
    setFaqs(db.getFAQs());

    // Auto-login a default seeker to make the demo active out of the box
    const users = db.getUsers();
    const defaultSeeker = users.find(u => u.role === 'JOB_SEEKER');
    if (defaultSeeker) {
      setCurrentUser(defaultSeeker);
      setCurrentRole('JOB_SEEKER');
      const profiles = db.getProfiles();
      const profile = profiles.find(p => p.userId === defaultSeeker.id) || null;
      setUserProfile(profile);
    }
  }, []);

  // Synchronize localStorage on state changes
  const saveCompaniesState = (newCompanies: mock.Company[]) => {
    setCompanies(newCompanies);
    db.setCompanies(newCompanies);
  };

  const saveJobsState = (newJobs: mock.Job[]) => {
    setJobs(newJobs);
    db.setJobs(newJobs);
  };

  const saveApplicationsState = (newApps: mock.Application[]) => {
    setApplications(newApps);
    db.setApplications(newApps);
  };

  const saveSavedJobsState = (newSaved: mock.SavedJob[]) => {
    setSavedJobs(newSaved);
    db.setSavedJobs(newSaved);
  };

  const saveInterviewsState = (newInterviews: mock.Interview[]) => {
    setInterviews(newInterviews);
    db.setInterviews(newInterviews);
  };

  const saveMessagesState = (newMessages: mock.Message[]) => {
    setMessages(newMessages);
    db.setMessages(newMessages);
  };

  const saveNotificationsState = (newNotifs: mock.Notification[]) => {
    setNotifications(newNotifs);
    db.setNotifications(newNotifs);
  };

  // Actions implementations
  const login = (email: string, passwordHash: string): boolean => {
    const users = db.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === passwordHash);
    if (user) {
      setCurrentUser(user);
      setCurrentRole(user.role);
      const profiles = db.getProfiles();
      const profile = profiles.find(p => p.userId === user.id) || null;
      setUserProfile(profile);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentRole('GUEST');
    setUserProfile(null);
  };

  const registerUser = (email: string, passwordHash: string, role: mock.User['role']): boolean => {
    const users = db.getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return false; // Email taken
    }

    const newUser: mock.User = {
      id: `u-${Date.now()}`,
      email,
      passwordHash,
      role,
      companyId: role === 'EMPLOYER' ? 'c-1' : undefined, // default mock company linkage
      createdAt: new Date().toISOString()
    };

    const newUsersList = [...users, newUser];
    db.setUsers(newUsersList);
    
    // Create matching profile for Seeker
    if (role === 'JOB_SEEKER') {
      const profiles = db.getProfiles();
      const newProfile: mock.Profile = {
        id: `p-${Date.now()}`,
        userId: newUser.id,
        fullName: email.split('@')[0],
        title: 'Junior Developer',
        bio: 'Welcome to your career profile page! Fill this in.',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        resumeUrl: '',
        resumeParsedText: '',
        skills: ['React', 'JavaScript'],
        experience: [],
        education: [],
        location: 'Remote',
        website: '',
        github: '',
        linkedin: ''
      };
      db.setProfiles([...profiles, newProfile]);
      setUserProfile(newProfile);
    }

    setCurrentUser(newUser);
    setCurrentRole(role);
    return true;
  };

  const switchRole = (role: mock.User['role']) => {
    setCurrentRole(role);
    // Find matching profile for this role in mock DB
    const users = db.getUsers();
    let matchingUser = users.find(u => u.role === role);
    
    if (matchingUser) {
      setCurrentUser(matchingUser);
      const profiles = db.getProfiles();
      setUserProfile(profiles.find(p => p.userId === matchingUser.id) || null);
    } else {
      // Simulate switching context
      setCurrentUser({
        id: `u-${role.toLowerCase()}`,
        email: `${role.toLowerCase()}@yukta.com`,
        passwordHash: '123',
        role,
        companyId: role === 'EMPLOYER' ? 'c-1' : undefined,
        createdAt: new Date().toISOString()
      });
      setUserProfile(null);
    }
  };

  const updateProfile = (updated: Partial<mock.Profile>) => {
    if (!userProfile) return;
    const updatedProfile = { ...userProfile, ...updated };
    setUserProfile(updatedProfile);

    const profiles = db.getProfiles();
    const updatedProfilesList = profiles.map(p => p.id === userProfile.id ? updatedProfile : p);
    db.setProfiles(updatedProfilesList);
  };

  // Job Actions
  const createJob = (jobData: Omit<mock.Job, 'id' | 'createdAt' | 'status' | 'verified'>): mock.Job => {
    const newJob: mock.Job = {
      ...jobData,
      id: `j-${Date.now()}`,
      status: 'OPEN',
      verified: false,
      createdAt: new Date().toISOString()
    };
    saveJobsState([newJob, ...jobs]);
    return newJob;
  };

  const updateJob = (jobId: string, updates: Partial<mock.Job>) => {
    const updated = jobs.map(j => j.id === jobId ? { ...j, ...updates } : j);
    saveJobsState(updated);
  };

  const deleteJob = (jobId: string) => {
    const remaining = jobs.filter(j => j.id !== jobId);
    saveJobsState(remaining);
  };

  const toggleSaveJob = (jobId: string) => {
    if (!currentUser) return;
    const saved = db.getSavedJobs();
    const index = saved.findIndex(sj => sj.userId === currentUser.id && sj.jobId === jobId);

    if (index > -1) {
      const remaining = saved.filter((_, idx) => idx !== index);
      saveSavedJobsState(remaining);
    } else {
      const newSavedItem: mock.SavedJob = {
        id: `sj-${Date.now()}`,
        userId: currentUser.id,
        jobId,
        createdAt: new Date().toISOString()
      };
      saveSavedJobsState([...saved, newSavedItem]);
    }
  };

  // Applications
  const applyToJob = async (jobId: string, resumeUrl: string, coverLetter: string): Promise<mock.Application> => {
    const targetJob = jobs.find(j => j.id === jobId);
    const skillsRequired = targetJob ? targetJob.skillsRequired : [];
    const profileSkills = userProfile ? userProfile.skills : [];
    
    // Get AI score calculation
    const { score, explanation } = aiService.calculateMatchScore(profileSkills, skillsRequired);

    const newApp: mock.Application = {
      id: `app-${Date.now()}`,
      jobId,
      seekerId: userProfile?.id || "p-seeker",
      resumeUrl,
      coverLetter,
      status: 'APPLIED',
      aiMatchScore: score,
      aiMatchExplanation: explanation,
      statusHistory: [
        { status: 'APPLIED', date: new Date().toISOString(), notes: 'Application submitted successfully.' }
      ],
      createdAt: new Date().toISOString()
    };

    saveApplicationsState([newApp, ...applications]);

    // Send Realtime-like notification
    if (currentUser) {
      const newNotification: mock.Notification = {
        id: `n-${Date.now()}`,
        userId: currentUser.id,
        title: "Application Submitted",
        content: `Your application for "${targetJob?.title || 'Job'}" was submitted successfully. AI Match rating: ${score}%.`,
        type: 'APPLICATION_STATUS',
        isRead: false,
        createdAt: new Date().toISOString()
      };
      saveNotificationsState([newNotification, ...notifications]);
    }

    return newApp;
  };

  const updateApplicationStatus = (appId: string, newStatus: mock.Application['status'], notes?: string) => {
    const app = applications.find(a => a.id === appId);
    if (!app) return;

    const updatedHistory = [
      ...(app.statusHistory || []),
      { status: newStatus, date: new Date().toISOString(), notes: notes || `Status updated to ${newStatus}` }
    ];

    const updatedApp: mock.Application = {
      ...app,
      status: newStatus,
      statusHistory: updatedHistory
    };

    const updatedList = applications.map(a => a.id === appId ? updatedApp : a);
    saveApplicationsState(updatedList);

    // Notify candidate
    // Find seeker userId
    const profiles = db.getProfiles();
    const seekerProfile = profiles.find(p => p.id === app.seekerId);
    if (seekerProfile) {
      const newNotification: mock.Notification = {
        id: `n-${Date.now()}`,
        userId: seekerProfile.userId,
        title: "Application Status Changed",
        content: `Your application status for "${jobs.find(j => j.id === app.jobId)?.title}" was updated to ${newStatus}.`,
        type: 'APPLICATION_STATUS',
        isRead: false,
        createdAt: new Date().toISOString()
      };
      saveNotificationsState([newNotification, ...notifications]);
    }
  };

  // Interviews
  const scheduleInterview = (appId: string, title: string, scheduledAt: string, location: string, meetingLink?: string): mock.Interview => {
    const newInterview: mock.Interview = {
      id: `int-${Date.now()}`,
      applicationId: appId,
      title,
      scheduledAt,
      location,
      meetingLink,
      status: 'SCHEDULED'
    };

    saveInterviewsState([newInterview, ...interviews]);
    updateApplicationStatus(appId, 'INTERVIEW', `Interview scheduled: "${title}" at ${new Date(scheduledAt).toLocaleString()}`);
    return newInterview;
  };

  // Messenger
  const sendMessage = (receiverId: string, content: string) => {
    if (!currentUser) return;
    const newMessage: mock.Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      receiverId,
      content,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    saveMessagesState([...messages, newMessage]);
  };

  const markNotificationsAsRead = () => {
    if (!currentUser) return;
    const updated = notifications.map(n => n.userId === currentUser.id ? { ...n, isRead: true } : n);
    saveNotificationsState(updated);
  };

  // Admin Verification
  const verifyCompany = (companyId: string) => {
    const updated = companies.map(c => c.id === companyId ? { ...c, verified: !c.verified } : c);
    saveCompaniesState(updated);
  };

  const verifyJob = (jobId: string) => {
    const updated = jobs.map(j => j.id === jobId ? { ...j, verified: !j.verified } : j);
    saveJobsState(updated);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        userProfile,
        companies,
        jobs,
        applications,
        savedJobs,
        interviews,
        messages,
        notifications,
        blogs,
        faqs,
        login,
        logout,
        registerUser,
        switchRole,
        updateProfile,
        createJob,
        updateJob,
        deleteJob,
        toggleSaveJob,
        applyToJob,
        updateApplicationStatus,
        scheduleInterview,
        sendMessage,
        markNotificationsAsRead,
        verifyCompany,
        verifyJob
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
