'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Job, Application, Profile } from '@/services/mockData';
import { 
  Building, 
  Plus, 
  Users, 
  Briefcase, 
  Calendar, 
  Sparkles, 
  MapPin, 
  FileText, 
  Check, 
  X, 
  SlidersHorizontal,
  ChevronDown,
  Info,
  Clock,
  Trash2,
  Video
} from 'lucide-react';

export default function EmployerDashboard() {
  const { 
    currentUser, 
    jobs, 
    applications, 
    companies, 
    createJob, 
    updateJob, 
    deleteJob, 
    updateApplicationStatus, 
    scheduleInterview,
    switchRole
  } = useApp();

  const [activeTab, setActiveTab] = useState<'JOBS' | 'CANDIDATES'>('JOBS');
  
  // Post Job modal state
  const [postJobOpen, setPostJobOpen] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newSalaryMin, setNewSalaryMin] = useState<number>(80000);
  const [newSalaryMax, setNewSalaryMax] = useState<number>(130000);
  const [newLocation, setNewLocation] = useState<string>('San Francisco, CA');
  const [newWorkMode, setNewWorkMode] = useState<'REMOTE' | 'HYBRID' | 'ONSITE'>('HYBRID');
  const [newJobType, setNewJobType] = useState<'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP'>('FULL_TIME');
  const [newSkills, setNewSkills] = useState<string>('React, TypeScript, Node.js');

  // Schedule Interview modal state
  const [scheduleModalOpen, setScheduleModalOpen] = useState<boolean>(false);
  const [schedulingApp, setSchedulingApp] = useState<Application | null>(null);
  const [intTitle, setIntTitle] = useState<string>('Technical Assessment Interview');
  const [intDate, setIntDate] = useState<string>('');
  const [intLink, setIntLink] = useState<string>('https://meet.google.com/xyz-pdq-abc');

  // Enforce correct role view in demo mode
  useEffect(() => {
    if (currentUser && currentUser.role !== 'EMPLOYER') {
      switchRole('EMPLOYER');
    }
  }, [currentUser]);

  // Employer company logic
  const employerCompany = companies.find(c => c.id === currentUser?.companyId) || companies[0];

  const myJobs = jobs.filter(j => j.companyId === employerCompany?.id);
  const jobIds = myJobs.map(j => j.id);
  const myApplications = applications.filter(a => jobIds.includes(a.jobId));

  const stats = {
    activeJobs: myJobs.filter(j => j.status === 'OPEN').length,
    totalApplicants: myApplications.length,
    screeningCount: myApplications.filter(a => a.status === 'SCREENING').length,
    interviewsScheduled: myApplications.filter(a => a.status === 'INTERVIEW').length
  };

  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    createJob({
      companyId: employerCompany.id,
      title: newTitle,
      description: newDesc,
      requirements: [
        "Strong knowledge of backend database indices and systems architecture.",
        "Excellent communication skills and team alignment experience."
      ],
      responsibilities: [
        "Participate in design syncs with front/backend developers.",
        "Write robust integration scripts and clean code comments."
      ],
      salaryMin: Number(newSalaryMin),
      salaryMax: Number(newSalaryMax),
      currency: "USD",
      experienceMin: 3,
      experienceMax: 7,
      location: newLocation,
      workMode: newWorkMode,
      jobType: newJobType,
      skillsRequired: newSkills.split(',').map(s => s.trim()),
      isFeatured: false
    });

    setPostJobOpen(false);
    // Reset values
    setNewTitle('');
    setNewDesc('');
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedulingApp || !intDate) return;

    scheduleInterview(schedulingApp.id, intTitle, intDate, 'Google Meet', intLink);
    setScheduleModalOpen(false);
    alert('Interview scheduled and candidate notified!');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* Header Info */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-gradient-to-tr from-primary to-secondary rounded-2xl flex items-center justify-center text-white font-extrabold shadow-md">
            <Building className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{employerCompany?.name} Portal</h1>
            <p className="text-xs text-slate-500">Plan: {employerCompany?.subscriptionPlan} Tier | Verified Employer</p>
          </div>
        </div>

        <button
          onClick={() => setPostJobOpen(true)}
          className="bg-primary hover:bg-primary-dark text-white rounded-xl px-5 py-3 text-xs font-bold shadow-md shadow-primary/20 transition-all flex items-center space-x-1 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Post New Job</span>
        </button>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <Briefcase className="h-5 w-5 text-primary mb-3" />
          <div className="text-xs font-semibold text-slate-500">Active Job Postings</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.activeJobs}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <Users className="h-5 w-5 text-secondary mb-3" />
          <div className="text-xs font-semibold text-slate-500">Total Applicants</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalApplicants}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <SlidersHorizontal className="h-5 w-5 text-amber-500 mb-3" />
          <div className="text-xs font-semibold text-slate-500">In Screening</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.screeningCount}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <Calendar className="h-5 w-5 text-accent mb-3" />
          <div className="text-xs font-semibold text-slate-500">Interviews Scheduled</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.interviewsScheduled}</div>
        </div>
      </div>

      {/* Funnel pipeline visual bar */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 mb-8">
        <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide mb-4">Hiring Funnel Status</h3>
        <div className="grid grid-cols-4 gap-2.5 text-center text-xs">
          <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
            <span className="font-extrabold text-blue-500">{myApplications.filter(a => a.status === 'APPLIED').length}</span>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Applied</p>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <span className="font-extrabold text-amber-500">{stats.screeningCount}</span>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Screening</p>
          </div>
          <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
            <span className="font-extrabold text-purple-500">{stats.interviewsScheduled}</span>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Interviews</p>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <span className="font-extrabold text-emerald-500">{myApplications.filter(a => a.status === 'OFFER' || a.status === 'HIRED').length}</span>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Offers/Hired</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 pb-px text-xs font-bold text-slate-500 mb-6">
        <button
          onClick={() => setActiveTab('JOBS')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'JOBS' ? 'border-primary text-primary dark:text-white font-extrabold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          My Listings ({myJobs.length})
        </button>
        <button
          onClick={() => setActiveTab('CANDIDATES')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'CANDIDATES' ? 'border-primary text-primary dark:text-white font-extrabold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Candidate Queue ({myApplications.length})
        </button>
      </div>

      {/* Job list Tab */}
      {activeTab === 'JOBS' && (
        <div className="space-y-4">
          {myJobs.length === 0 ? (
            <div className="glass-card p-12 text-center rounded-2xl">
              <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <p className="text-xs text-slate-500">No jobs posted yet. Click "Post New Job" to begin.</p>
            </div>
          ) : (
            myJobs.map((job) => (
              <div key={job.id} className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white">{job.title}</h3>
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded ${
                      job.status === 'OPEN' ? 'bg-success/15 text-success' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{job.location} | {job.workMode} | {job.jobType.replace('_', ' ')}</p>
                  <p className="text-[10px] text-slate-400 mt-1.5 flex items-center">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    Posted on {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => updateJob(job.id, { status: job.status === 'OPEN' ? 'CLOSED' : 'OPEN' })}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-850 dark:text-white cursor-pointer"
                  >
                    Toggle Status
                  </button>
                  <button
                    onClick={() => deleteJob(job.id)}
                    className="p-2 border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/20 text-rose-500 rounded-xl hover:bg-rose-100/65 cursor-pointer"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Candidate Pipeline Tab */}
      {activeTab === 'CANDIDATES' && (
        <div className="space-y-4">
          {myApplications.length === 0 ? (
            <div className="glass-card p-12 text-center rounded-2xl">
              <Users className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <p className="text-xs text-slate-500">No candidate applications received yet.</p>
            </div>
          ) : (
            // Rank by matchScore descending
            [...myApplications].sort((a, b) => b.aiMatchScore - a.aiMatchScore).map((app) => {
              const job = jobs.find(j => j.id === app.jobId);
              
              return (
                <div key={app.id} className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="text-xs">
                      <div className="flex items-center space-x-2 flex-wrap">
                        <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">Alex Rivera</span>
                        <span className="inline-flex items-center text-[10px] font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-full">
                          <Sparkles className="h-3 w-3 mr-0.5" />
                          Rank #{app.aiMatchScore}% Score
                        </span>
                      </div>
                      <p className="text-slate-500 mt-1 font-semibold">Applied for: <span className="text-slate-800 dark:text-slate-200 font-bold">{job?.title}</span></p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>

                    {/* Change Status Dropdown */}
                    <div className="flex items-center space-x-2">
                      <select
                        value={app.status}
                        onChange={(e) => updateApplicationStatus(app.id, e.target.value as Application['status'])}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold outline-none dark:text-white cursor-pointer"
                      >
                        <option value="APPLIED">Applied</option>
                        <option value="SCREENING">Screening</option>
                        <option value="INTERVIEW">Interview</option>
                        <option value="OFFER">Offer</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="HIRED">Hired</option>
                      </select>

                      <button
                        onClick={() => { setSchedulingApp(app); setScheduleModalOpen(true); }}
                        className="rounded-xl bg-primary hover:bg-primary-dark text-white px-4 py-2 text-xs font-bold shadow-md shadow-primary/10 flex items-center space-x-1 cursor-pointer"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Schedule</span>
                      </button>
                    </div>
                  </div>

                  {/* Summary/Notes from resume */}
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs space-y-1.5 border border-slate-100 dark:border-slate-850">
                    <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center">
                      <FileText className="h-3.5 w-3.5 mr-1 text-primary" />
                      Candidate Resume Highlights
                    </span>
                    <p className="text-slate-500 leading-relaxed text-[11px]">
                      "Alex Rivera. Senior Full Stack Engineer. Skills: React, Next.js, TypeScript, Node.js, Python, PostgreSQL, REST APIs. Experience: 4 years at TechSol, 2 years at Innovate LLC."
                    </p>
                    <div className="mt-1 pt-1.5 border-t border-slate-100 dark:border-slate-800/80 text-[10px] text-slate-400">
                      AI Match explanation: {app.aiMatchExplanation}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Post Job Modal */}
      {postJobOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 relative">
            <button 
              onClick={() => setPostJobOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm sm:text-base font-extrabold text-slate-850 dark:text-white mb-4">Post a New Job Opening</h3>

            <form onSubmit={handlePostJobSubmit} className="space-y-4 text-xs text-left">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Backend Engineer"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Job Description Overview</label>
                <textarea
                  placeholder="Detail primary technologies and targets..."
                  rows={4}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Salary Min (Annual $)</label>
                  <input
                    type="number"
                    value={newSalaryMin}
                    onChange={(e) => setNewSalaryMin(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Salary Max (Annual $)</label>
                  <input
                    type="number"
                    value={newSalaryMax}
                    onChange={(e) => setNewSalaryMax(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Work Mode</label>
                  <select
                    value={newWorkMode}
                    onChange={(e) => setNewWorkMode(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  >
                    <option value="REMOTE">Remote</option>
                    <option value="HYBRID">Hybrid</option>
                    <option value="ONSITE">Onsite</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
                  <select
                    value={newJobType}
                    onChange={(e) => setNewJobType(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="INTERNSHIP">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Required Skills (Comma separated)</label>
                <input
                  type="text"
                  placeholder="React, Python, Go"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPostJobOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-semibold shadow-md cursor-pointer"
                >
                  Publish Opening
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {scheduleModalOpen && schedulingApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 relative">
            <button 
              onClick={() => setScheduleModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm sm:text-base font-extrabold text-slate-850 dark:text-white mb-4 flex items-center space-x-1">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Schedule Interview Call</span>
            </h3>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 text-xs text-left">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Interview Title</label>
                <input
                  type="text"
                  value={intTitle}
                  onChange={(e) => setIntTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Date & Time</label>
                <input
                  type="datetime-local"
                  value={intDate}
                  onChange={(e) => setIntDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Online Meeting URL (Google Meet / Zoom)</label>
                <input
                  type="text"
                  value={intLink}
                  onChange={(e) => setIntLink(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setScheduleModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-semibold shadow-md cursor-pointer"
                >
                  Schedule Call
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
