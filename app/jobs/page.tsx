'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Job, Company } from '@/services/mockData';
import { 
  Search, 
  MapPin, 
  SlidersHorizontal, 
  Briefcase, 
  Clock, 
  DollarSign, 
  Heart, 
  Share2, 
  CheckCircle2, 
  AlertCircle,
  Building,
  Sparkles,
  ArrowUpRight,
  Send,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Search Params Wrapper component for Next.js App Router Suspense requirements
function JobsSearchContent() {
  const searchParams = useSearchParams();
  const { 
    jobs, 
    companies, 
    applications, 
    savedJobs, 
    toggleSaveJob, 
    applyToJob, 
    currentUser,
    userProfile 
  } = useApp();

  // Search parameter inputs
  const [query, setQuery] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Filters state
  const [workMode, setWorkMode] = useState<string>('ALL');
  const [jobType, setJobType] = useState<string>('ALL');
  const [minSalary, setMinSalary] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('LATEST');

  // Application Modal state
  const [applyModalOpen, setApplyModalOpen] = useState<boolean>(false);
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [resumeUrl, setResumeUrl] = useState<string>('');
  const [coverLetter, setCoverLetter] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Load URL queries on mount
  useEffect(() => {
    const q = searchParams.get('query') || '';
    const l = searchParams.get('location') || '';
    setQuery(q);
    setLocation(l);
  }, [searchParams]);

  // Handle job list filtering
  const filteredJobs = jobs.filter(job => {
    const company = companies.find(c => c.id === job.companyId);
    
    // Match query title / company / skills
    const matchesQuery = !query || 
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      (company && company.name.toLowerCase().includes(query.toLowerCase())) ||
      job.skillsRequired.some(s => s.toLowerCase().includes(query.toLowerCase()));

    // Match location
    const matchesLocation = !location || 
      job.location.toLowerCase().includes(location.toLowerCase()) ||
      job.workMode.toLowerCase().includes(location.toLowerCase());

    // Match work mode
    const matchesWorkMode = workMode === 'ALL' || job.workMode === workMode;

    // Match job type
    const matchesJobType = jobType === 'ALL' || job.jobType === jobType;

    // Match min salary
    const matchesSalary = job.salaryMin >= minSalary;

    return matchesQuery && matchesLocation && matchesWorkMode && matchesJobType && matchesSalary && job.status === 'OPEN';
  }).sort((a, b) => {
    if (sortBy === 'SALARY') {
      return b.salaryMax - a.salaryMax;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // Default selected job to first result if none active
  useEffect(() => {
    if (filteredJobs.length > 0 && (!selectedJob || !filteredJobs.some(fj => fj.id === selectedJob.id))) {
      setSelectedJob(filteredJobs[0]);
    } else if (filteredJobs.length === 0) {
      setSelectedJob(null);
    }
  }, [jobs, query, location, workMode, jobType, minSalary, sortBy]);

  // Pre-fill user profile resume if logged in
  useEffect(() => {
    if (userProfile && userProfile.resumeUrl) {
      setResumeUrl(userProfile.resumeUrl);
    }
  }, [userProfile]);

  const openApplyModal = (job: Job) => {
    setApplyingJob(job);
    setApplyModalOpen(true);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJob) return;

    setIsSubmitting(true);
    try {
      await applyToJob(applyingJob.id, resumeUrl || "https://yuktajobx.com/mock-resume.pdf", coverLetter);
      setApplyModalOpen(false);
      setCoverLetter('');
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasApplied = (jobId: string) => {
    return applications.some(app => app.jobId === jobId && (userProfile ? app.seekerId === userProfile.id : true));
  };

  const isSaved = (jobId: string) => {
    return savedJobs.some(sj => sj.jobId === jobId && (currentUser ? sj.userId === currentUser.id : true));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Search bar */}
      <div className="glass-panel p-4 rounded-2xl mb-6 border border-slate-200/50 dark:border-slate-800/50">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 flex items-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950 p-2 rounded-xl">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search jobs, skills, or companies"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-xs outline-none dark:text-white"
            />
          </div>
          <div className="md:col-span-4 flex items-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950 p-2 rounded-xl">
            <MapPin className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Location or work mode"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-xs outline-none dark:text-white"
            />
          </div>

          <div className="md:col-span-2 flex items-center border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950 p-2 rounded-xl">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400 mr-2" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-transparent text-xs outline-none border-0 text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
            >
              <option value="LATEST">Sort: Latest</option>
              <option value="SALARY">Sort: Salary</option>
            </select>
          </div>

          <button 
            onClick={() => { setQuery(''); setLocation(''); setWorkMode('ALL'); setJobType('ALL'); setMinSalary(0); }}
            className="md:col-span-2 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 rounded-xl p-2 bg-slate-50 dark:bg-slate-900 transition-colors"
          >
            Clear Filters
          </button>
        </div>

        {/* Inline Filters */}
        <div className="mt-4 flex flex-wrap gap-2.5 items-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Work Mode:</span>
          {['ALL', 'REMOTE', 'HYBRID', 'ONSITE'].map((mode) => (
            <button
              key={mode}
              onClick={() => setWorkMode(mode)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                workMode === mode 
                  ? 'bg-primary text-white shadow-sm shadow-primary/10' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {mode}
            </button>
          ))}

          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide ml-4">Job Type:</span>
          {['ALL', 'FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP'].map((type) => (
            <button
              key={type}
              onClick={() => setJobType(type)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                jobType === type 
                  ? 'bg-secondary text-white shadow-sm shadow-secondary/10' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {type.replace('_', ' ')}
            </button>
          ))}

          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide ml-4">Salary:</span>
          <input
            type="range"
            min="0"
            max="180000"
            step="10000"
            value={minSalary}
            onChange={(e) => setMinSalary(Number(e.target.value))}
            className="w-24 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">${minSalary.toLocaleString()}+</span>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Job Cards */}
        <div className="lg:col-span-5 space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 mb-2">
            <span>Showing {filteredJobs.length} matches</span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="glass-card p-12 text-center rounded-2xl">
              <AlertCircle className="h-10 w-10 text-slate-400 mx-auto mb-4" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No Jobs Found</h3>
              <p className="text-xs text-slate-500 mt-1">Try resetting filters or modifying search keywords.</p>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const company = companies.find(c => c.id === job.companyId);
              const active = selectedJob?.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`glass-card p-5 rounded-2xl border cursor-pointer text-left transition-all ${
                    active 
                      ? 'border-primary ring-1 ring-primary bg-slate-50/50 dark:bg-slate-900/60' 
                      : 'border-slate-200/50 dark:border-slate-800/50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-1">{job.title}</h3>
                      <p className="text-xs font-semibold text-primary dark:text-accent mt-0.5">{company?.name}</p>
                    </div>
                    {company?.logoUrl && (
                      <img src={company.logoUrl} alt={company.name} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center text-[9px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded">
                      {job.workMode}
                    </span>
                    <span className="inline-flex items-center text-[9px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded">
                      {job.jobType.replace('_', ' ')}
                    </span>
                    <span className="inline-flex items-center text-[9px] font-bold text-success bg-success/10 px-2 py-0.5 rounded">
                      ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center text-[10px] text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                    </span>
                    {hasApplied(job.id) && (
                      <span className="text-success font-bold flex items-center space-x-0.5">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Applied</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Split Detail Pane */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          {selectedJob ? (
            (() => {
              const company = companies.find(c => c.id === selectedJob.companyId);
              const applied = hasApplied(selectedJob.id);
              const saved = isSaved(selectedJob.id);
              
              // Calculate custom match scores
              const matchPercent = userProfile 
                ? Math.round((userProfile.skills.filter(s => selectedJob.skillsRequired.some(js => js.toLowerCase() === s.toLowerCase())).length / selectedJob.skillsRequired.length) * 100 + 40)
                : 35;
              const matchFinal = Math.min(matchPercent, 98);

              return (
                <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 max-h-[calc(100vh-220px)] overflow-y-auto text-left">
                  
                  {/* Title Header */}
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">{selectedJob.title}</h2>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <span className="text-xs font-semibold text-primary dark:text-accent hover:underline">{company?.name}</span>
                        {company?.verified && (
                          <span className="inline-flex items-center text-[9px] font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.5 rounded">
                            Verified Employer
                          </span>
                        )}
                        <span className="text-xs text-slate-400 flex items-center">
                          <MapPin className="h-3.5 w-3.5 mr-1" />
                          {selectedJob.location}
                        </span>
                      </div>
                    </div>
                    {company?.logoUrl && (
                      <img src={company.logoUrl} alt={company.name} className="w-14 h-14 rounded-2xl object-cover flex-shrink-0 shadow-sm border border-slate-100 dark:border-slate-800" />
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => !applied && openApplyModal(selectedJob)}
                      disabled={applied}
                      className={`flex-1 rounded-xl px-5 py-3 text-xs font-bold shadow-md transition-all flex items-center justify-center space-x-1 cursor-pointer ${
                        applied 
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default' 
                          : 'bg-primary hover:bg-primary-dark text-white shadow-primary/20'
                      }`}
                    >
                      <Send className="h-4 w-4" />
                      <span>{applied ? 'Application Submitted' : 'Easy Apply Now'}</span>
                    </button>
                    <button
                      onClick={() => toggleSaveJob(selectedJob.id)}
                      className={`px-4 py-3 rounded-xl border transition-colors flex items-center justify-center cursor-pointer ${
                        saved 
                          ? 'border-rose-200 bg-rose-50 dark:bg-rose-950/20 text-rose-500 hover:bg-rose-100' 
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100/30 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* AI Match Meter */}
                  <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border border-primary/10 flex items-center space-x-4">
                    <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="28" cy="28" r="24" className="stroke-slate-200 dark:stroke-slate-800 fill-none" strokeWidth="4" />
                        <circle 
                          cx="28" 
                          cy="28" 
                          r="24" 
                          className="stroke-primary fill-none" 
                          strokeWidth="4" 
                          strokeDasharray={2 * Math.PI * 24}
                          strokeDashoffset={2 * Math.PI * 24 * (1 - matchFinal / 100)} 
                        />
                      </svg>
                      <span className="absolute text-[10px] font-extrabold text-primary dark:text-accent">{matchFinal}%</span>
                    </div>
                    <div className="flex-1 text-xs">
                      <div className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                        <Sparkles className="h-3.5 w-3.5 text-secondary animate-pulse" />
                        <span>AI Score Matcher</span>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 leading-normal">
                        {userProfile 
                          ? `You possess ${userProfile.skills.filter(s => selectedJob.skillsRequired.some(js => js.toLowerCase() === s.toLowerCase())).length} of the required skills.` 
                          : "Log in or fill in your skills profile to calculate custom recommendations."}
                      </p>
                    </div>
                  </div>

                  {/* Salary, Mode details */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Salary</div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                        ${selectedJob.salaryMin.toLocaleString()} - ${selectedJob.salaryMax.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Employment</div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                        {selectedJob.jobType.replace('_', ' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Experience</div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                        {selectedJob.experienceMin}+ years
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Location</div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                        {selectedJob.workMode}
                      </div>
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="mt-8 space-y-6 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Job Description</h4>
                      <p>{selectedJob.description}</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Key Requirements</h4>
                      <ul className="list-disc pl-4 space-y-1">
                        {selectedJob.requirements.map((req, rIdx) => (
                          <li key={rIdx}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Primary Responsibilities</h4>
                      <ul className="list-disc pl-4 space-y-1">
                        {selectedJob.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx}>{resp}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">About {company?.name}</h4>
                      <p>{company?.description}</p>
                      <p className="mt-2 text-slate-400">Industry: {company?.industry} | Size: {company?.size}</p>
                    </div>
                  </div>

                </div>
              );
            })()
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <Briefcase className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400">No Job Selected</h3>
              <p className="text-xs text-slate-500 mt-1">Select an active card to display details.</p>
            </div>
          )}
        </div>

      </div>

      {/* Easy Apply Modal Overlay */}
      {applyModalOpen && applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center space-x-2 text-slate-800 dark:text-white mb-4">
              <Sparkles className="h-5 w-5 text-secondary" />
              <h3 className="text-sm sm:text-base font-extrabold">Easy Apply: {applyingJob.title}</h3>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4 text-xs text-left">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Resume File Link (PDF/DOCX)</label>
                <input
                  type="text"
                  placeholder="https://example.com/my-resume.pdf"
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                  required
                />
                <p className="text-[10px] text-slate-400 mt-1">Provide any public web PDF/DOCX or leave default mock url.</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Cover Letter (Optional)</label>
                <textarea
                  placeholder="Introduce yourself and explain why you're a great fit..."
                  rows={4}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                />
              </div>

              <div className="bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="font-extrabold text-slate-800 dark:text-slate-200 block mb-0.5">Predictive AI Screening</span>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Our system will immediately parse your profile and calculate a skill compatibility score (0-100%) for review on the Employer's candidate board.
                </p>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-semibold shadow-md shadow-primary/10 transition-colors flex items-center justify-center cursor-pointer"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs text-slate-500 font-bold">Loading Jobs Explorer...</div>}>
      <JobsSearchContent />
    </Suspense>
  );
}
