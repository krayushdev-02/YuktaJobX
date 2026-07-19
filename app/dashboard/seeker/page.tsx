'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  User, 
  Briefcase, 
  Calendar, 
  Heart, 
  Bell, 
  Sparkles, 
  MapPin, 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  Video,
  ArrowRight,
  ExternalLink,
  Plus
} from 'lucide-react';

export default function SeekerDashboard() {
  const { 
    currentUser, 
    userProfile, 
    applications, 
    savedJobs, 
    interviews, 
    notifications, 
    jobs, 
    companies,
    switchRole
  } = useApp();

  const [activeTab, setActiveTab] = useState<'APPLICATIONS' | 'SAVED' | 'INTERVIEWS' | 'NOTIFICATIONS'>('APPLICATIONS');

  // Enforce correct role view in demo mode
  useEffect(() => {
    if (currentUser && currentUser.role !== 'JOB_SEEKER') {
      // Prompt switch or auto-switch to make it easy
      switchRole('JOB_SEEKER');
    }
  }, [currentUser]);

  if (!userProfile) {
    return (
      <div className="mx-auto max-w-xl text-center py-20">
        <h2 className="text-xl font-bold">Access Denied</h2>
        <p className="text-xs text-slate-500 mt-2">Please select 'JOB_SEEKER' in the Navbar role selector to simulate candidate profile.</p>
        <button onClick={() => switchRole('JOB_SEEKER')} className="mt-4 px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg cursor-pointer">
          Switch to Job Seeker
        </button>
      </div>
    );
  }

  // Count matches
  const myApplications = applications.filter(a => a.seekerId === userProfile.id);
  const mySavedJobs = savedJobs.filter(sj => sj.userId === userProfile.userId);
  const myInterviews = interviews.filter(i => myApplications.some(a => a.id === i.applicationId));
  const myNotifications = notifications.filter(n => n.userId === userProfile.userId);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Welcome Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-200/50 dark:border-slate-800/50 text-left">
        <div className="flex items-center space-x-4">
          <img 
            src={userProfile.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"} 
            alt={userProfile.fullName}
            className="w-16 h-16 rounded-2xl object-cover border border-slate-100 dark:border-slate-800 shadow-sm"
          />
          <div>
            <h1 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {userProfile.fullName}</h1>
            <p className="text-xs text-slate-500 flex items-center mt-1">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              {userProfile.location}
            </p>
          </div>
        </div>

        {/* Profile Strength Meter */}
        <div className="w-full md:w-64 space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <span>Profile Completion</span>
            <span>75%</span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '75%' }} />
          </div>
          <p className="text-[10px] text-slate-400">Complete missing education to boost application visibility.</p>
        </div>
      </div>

      {/* Grid Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-card p-5 rounded-2xl text-left border border-slate-200/50 dark:border-slate-800/50">
          <Briefcase className="h-5 w-5 text-primary mb-3" />
          <div className="text-xs font-semibold text-slate-500">Applications</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{myApplications.length}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl text-left border border-slate-200/50 dark:border-slate-800/50">
          <Calendar className="h-5 w-5 text-secondary mb-3" />
          <div className="text-xs font-semibold text-slate-500">Interviews</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{myInterviews.length}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl text-left border border-slate-200/50 dark:border-slate-800/50">
          <Heart className="h-5 w-5 text-rose-500 mb-3" />
          <div className="text-xs font-semibold text-slate-500">Saved Jobs</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{mySavedJobs.length}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl text-left border border-slate-200/50 dark:border-slate-800/50">
          <Bell className="h-5 w-5 text-accent mb-3" />
          <div className="text-xs font-semibold text-slate-500">Notifications</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{myNotifications.length}</div>
        </div>
      </div>

      {/* Main Workspace split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        
        {/* Left Side: Navigation tabs & details lists */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Tabs header */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 pb-px text-xs font-bold text-slate-500">
            {(['APPLICATIONS', 'SAVED', 'INTERVIEWS', 'NOTIFICATIONS'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3.5 px-4 sm:px-6 cursor-pointer border-b-2 transition-all ${
                  activeTab === tab 
                    ? 'border-primary text-primary dark:text-white font-extrabold' 
                    : 'border-transparent hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Applications list */}
          {activeTab === 'APPLICATIONS' && (
            <div className="space-y-4">
              {myApplications.length === 0 ? (
                <div className="glass-card p-12 text-center rounded-2xl">
                  <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                  <p className="text-xs text-slate-500">You haven't applied to any jobs yet.</p>
                  <Link href="/jobs" className="mt-4 inline-flex items-center text-xs font-bold text-primary hover:underline">
                    Find Jobs now <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                myApplications.map((app) => {
                  const job = jobs.find(j => j.id === app.jobId);
                  const company = companies.find(c => c.id === job?.companyId);
                  
                  return (
                    <div key={app.id} className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex items-center space-x-3.5">
                          {company?.logoUrl && (
                            <img src={company.logoUrl} alt={company.name} className="w-10 h-10 rounded-lg object-cover border border-slate-100 dark:border-slate-800" />
                          )}
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{job?.title || 'Job Opening'}</h3>
                            <p className="text-xs font-semibold text-slate-500 mt-0.5">{company?.name} • {job?.location}</p>
                          </div>
                        </div>

                        {/* Status tag */}
                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${
                            app.status === 'APPLIED' ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' :
                            app.status === 'SCREENING' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400' :
                            app.status === 'INTERVIEW' ? 'bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400' :
                            app.status === 'OFFER' ? 'bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400' :
                            app.status === 'REJECTED' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400' :
                            'bg-success/15 text-success'
                          }`}>
                            {app.status}
                          </span>
                          
                          {/* AI match tag */}
                          <span className="inline-flex items-center text-[10px] font-bold text-secondary bg-secondary/15 px-2 py-1 rounded-full">
                            <Sparkles className="h-3 w-3 mr-0.5" />
                            {app.aiMatchScore}% Match
                          </span>
                        </div>
                      </div>

                      {/* Log details */}
                      {app.statusHistory && app.statusHistory.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Tracking History</h4>
                          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-1.5 space-y-2.5">
                            {app.statusHistory.map((hist, hIdx) => (
                              <div key={hIdx} className="pl-4 relative text-[11px]">
                                <div className="absolute -left-1 top-1.5 w-2 h-2 rounded-full bg-primary" />
                                <span className="font-bold text-slate-700 dark:text-slate-300">{hist.status}</span>
                                <span className="text-slate-400 ml-2">{new Date(hist.date).toLocaleDateString()}</span>
                                <p className="text-slate-500 mt-0.5">{hist.notes}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Saved jobs list */}
          {activeTab === 'SAVED' && (
            <div className="space-y-4">
              {mySavedJobs.length === 0 ? (
                <div className="glass-card p-12 text-center rounded-2xl">
                  <Heart className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                  <p className="text-xs text-slate-500">You haven't bookmarked any jobs yet.</p>
                </div>
              ) : (
                mySavedJobs.map((saved) => {
                  const job = jobs.find(j => j.id === saved.jobId);
                  const company = companies.find(c => c.id === job?.companyId);
                  
                  if (!job) return null;
                  
                  return (
                    <div key={saved.id} className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                          <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                        </h3>
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">{company?.name} • {job.location}</p>
                        <p className="text-[10px] font-bold text-primary mt-1.5">${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}</p>
                      </div>
                      <Link 
                        href={`/jobs/${job.id}`}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 text-[10px] font-extrabold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center space-x-1"
                      >
                        <span>Apply</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Interviews list */}
          {activeTab === 'INTERVIEWS' && (
            <div className="space-y-4">
              {myInterviews.length === 0 ? (
                <div className="glass-card p-12 text-center rounded-2xl">
                  <Calendar className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                  <p className="text-xs text-slate-500">No interviews currently scheduled.</p>
                </div>
              ) : (
                myInterviews.map((int) => (
                  <div key={int.id} className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white">{int.title}</h3>
                      <p className="text-xs font-semibold text-slate-500">Date: {new Date(int.scheduledAt).toLocaleString()}</p>
                      <p className="text-xs text-slate-500 flex items-center">
                        <Video className="h-3.5 w-3.5 text-slate-400 mr-1" />
                        {int.location}
                      </p>
                      {int.notes && <p className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800/50 p-2 rounded mt-2">{int.notes}</p>}
                    </div>

                    {int.meetingLink && (
                      <a 
                        href={int.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-primary hover:bg-primary-dark text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-primary/10 flex items-center space-x-1"
                      >
                        <span>Join Meeting</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'NOTIFICATIONS' && (
            <div className="space-y-3">
              {myNotifications.length === 0 ? (
                <div className="glass-card p-12 text-center rounded-2xl">
                  <Bell className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                  <p className="text-xs text-slate-500">All notifications caught up.</p>
                </div>
              ) : (
                myNotifications.map((notif) => (
                  <div key={notif.id} className="glass-card p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 flex items-start space-x-3 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{notif.title}</h4>
                      <p className="text-slate-500 mt-0.5">{notif.content}</p>
                      <span className="text-[9px] text-slate-400 block mt-1">{new Date(notif.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

        </div>

        {/* Right Side Widget: AI Tools links */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick AI Coaching panel */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <div className="flex items-center space-x-1.5 text-slate-900 dark:text-white mb-4">
              <Sparkles className="h-4.5 w-4.5 text-secondary animate-pulse" />
              <h3 className="text-xs font-bold uppercase tracking-wider">AI Tooling suite</h3>
            </div>
            
            <p className="text-xs text-slate-500 leading-normal mb-5">
              Utilize our AI modules to generate custom cover letters, audit ATS resume scores, or run code voice interview coaching.
            </p>

            <div className="space-y-3">
              <Link 
                href="/ai/resume-analyzer"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-xs font-bold"
              >
                <span>ATS Resume Analyzer</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link 
                href="/ai/interview-coach"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-xs font-bold"
              >
                <span>AI Interview Coach</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link 
                href="/ai/career-advisor"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-xs font-bold"
              >
                <span>Career Roadmaps</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </div>
          </div>

          {/* Quick Resume Link */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 text-xs">
            <h3 className="font-extrabold text-slate-800 dark:text-white mb-2">Resume Manager</h3>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl flex justify-between items-center border border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4 text-primary" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">Alex_Rivera_CV.pdf</span>
              </div>
              <a href={userProfile.resumeUrl} target="_blank" rel="noreferrer" className="text-primary dark:text-accent font-bold hover:underline">View</a>
            </div>
            <Link 
              href="/resume-builder"
              className="mt-4 block w-full text-center py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 font-bold hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer"
            >
              Update Resume Templates
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
