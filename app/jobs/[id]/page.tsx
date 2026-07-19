'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Job, Company } from '@/services/mockData';
import { 
  ArrowLeft, 
  MapPin, 
  Sparkles, 
  Briefcase, 
  DollarSign, 
  Clock, 
  Heart, 
  Share2, 
  Flag, 
  Building, 
  CheckCircle2, 
  Calendar,
  ChevronRight,
  ShieldCheck,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  
  const { 
    jobs, 
    companies, 
    applications, 
    savedJobs, 
    toggleSaveJob, 
    applyToJob, 
    userProfile, 
    currentUser 
  } = useApp();

  const [job, setJob] = useState<Job | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState<boolean>(false);
  const [resumeUrl, setResumeUrl] = useState<string>('');
  const [coverLetter, setCoverLetter] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [reportSuccess, setReportSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      const foundJob = jobs.find(j => j.id === id);
      if (foundJob) {
        setJob(foundJob);
        const foundCompany = companies.find(c => c.id === foundJob.companyId);
        setCompany(foundCompany || null);
      }
    }
  }, [id, jobs, companies]);

  // Sync profile resume
  useEffect(() => {
    if (userProfile && userProfile.resumeUrl) {
      setResumeUrl(userProfile.resumeUrl);
    }
  }, [userProfile]);

  if (!job) {
    return (
      <div className="mx-auto max-w-xl text-center py-20">
        <h2 className="text-xl font-bold">Job Not Found</h2>
        <p className="text-xs text-slate-500 mt-2">The listing might have expired or been deleted.</p>
        <Link href="/jobs" className="mt-4 inline-flex items-center text-xs font-bold text-primary hover:underline">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to listings
        </Link>
      </div>
    );
  }

  const hasApplied = applications.some(app => app.jobId === job.id && (userProfile ? app.seekerId === userProfile.id : true));
  const isSaved = savedJobs.some(sj => sj.jobId === job.id && (currentUser ? sj.userId === currentUser.id : true));

  // Compute AI Match score
  const matchPercent = userProfile 
    ? Math.round((userProfile.skills.filter(s => job.skillsRequired.some(js => js.toLowerCase() === s.toLowerCase())).length / job.skillsRequired.length) * 100 + 40)
    : 35;
  const matchFinal = Math.min(matchPercent, 98);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await applyToJob(job.id, resumeUrl || "https://yuktajobx.com/mock-resume.pdf", coverLetter);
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

  // Find related jobs (same company or similar skills)
  const relatedJobs = jobs.filter(j => j.id !== job.id && (j.companyId === job.companyId || j.skillsRequired.some(s => job.skillsRequired.includes(s)))).slice(0, 2);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Back button */}
      <Link href="/jobs" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-6">
        <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Listings
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        
        {/* Main Details Panel */}
        <div className="md:col-span-8 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">{job.title}</h1>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="text-xs font-semibold text-primary dark:text-accent hover:underline">{company?.name}</span>
                  {company?.verified && (
                    <span className="inline-flex items-center text-[9px] font-bold text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded">
                      Verified
                    </span>
                  )}
                  <span className="text-xs text-slate-400 flex items-center">
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    {job.location}
                  </span>
                </div>
              </div>
              {company?.logoUrl && (
                <img src={company.logoUrl} alt={company.name} className="w-16 h-16 rounded-2xl object-cover border border-slate-100 dark:border-slate-800" />
              )}
            </div>

            {/* Quick specifications */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 border-y border-slate-100 dark:border-slate-800 py-4">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Salary</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Job Type</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">{job.jobType.replace('_', ' ')}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Experience</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">{job.experienceMin}+ years</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Work Mode</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">{job.workMode}</div>
              </div>
            </div>

            {/* Details Content */}
            <div className="mt-8 space-y-6 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Job Overview</h3>
                <p>{job.description}</p>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Requirements</h3>
                <ul className="list-disc pl-4 space-y-1">
                  {job.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Responsibilities</h3>
                <ul className="list-disc pl-4 space-y-1">
                  {job.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>

              {company?.benefits && company.benefits.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Benefits & Perks</h3>
                  <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-400">
                    {company.benefits.map((b, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex space-x-2">
                <button
                  onClick={() => toggleSaveJob(job.id)}
                  className={`p-2.5 rounded-xl border transition-colors flex items-center justify-center cursor-pointer ${
                    isSaved 
                      ? 'border-rose-200 bg-rose-50 dark:bg-rose-950/20 text-rose-500 hover:bg-rose-100' 
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100/30 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Heart className={`h-4.5 w-4.5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Link copied to clipboard!");
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100/30 text-slate-500 dark:text-slate-400 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Share2 className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => !reportSuccess && setReportSuccess(true)}
                  className="text-xs text-slate-400 hover:text-rose-500 flex items-center space-x-1 cursor-pointer"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>{reportSuccess ? 'Reported' : 'Report Job'}</span>
                </button>
                <button
                  onClick={() => !hasApplied && setApplyModalOpen(true)}
                  disabled={hasApplied}
                  className={`rounded-xl px-6 py-3 text-xs font-bold shadow-md transition-all cursor-pointer ${
                    hasApplied 
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default' 
                      : 'bg-primary hover:bg-primary-dark text-white shadow-primary/20'
                  }`}
                >
                  {hasApplied ? 'Applied' : 'Easy Apply'}
                </button>
              </div>
            </div>

          </div>

          {/* About Company Widget */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">About {company?.name}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{company?.description}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
              <span>Industry: <b>{company?.industry}</b></span>
              <span>Employees: <b>{company?.size}</b></span>
              <span>Company Rating: <b className="text-amber-500">★ {company?.rating}</b></span>
            </div>
          </div>
        </div>

        {/* Sidebar Info Pane */}
        <div className="md:col-span-4 space-y-6">
          
          {/* AI Score Match widget */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <div className="flex items-center space-x-1.5 text-slate-900 dark:text-white mb-4">
              <Sparkles className="h-4.5 w-4.5 text-secondary" />
              <h3 className="text-xs font-bold uppercase tracking-wider">Predictive AI Match</h3>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="relative w-20 h-20 flex items-center justify-center mb-3">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="34" className="stroke-slate-200 dark:stroke-slate-800 fill-none" strokeWidth="6" />
                  <circle 
                    cx="40" 
                    cy="40" 
                    r="34" 
                    className="stroke-secondary fill-none" 
                    strokeWidth="6" 
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 * (1 - matchFinal / 100)} 
                  />
                </svg>
                <span className="absolute text-sm font-black text-secondary">{matchFinal}%</span>
              </div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {matchFinal > 80 ? 'Excellent Match Fit' : matchFinal > 60 ? 'Good Match Fit' : 'Fair Match Fit'}
              </h4>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                {userProfile 
                  ? `Your profile matches ${userProfile.skills.filter(s => job.skillsRequired.some(js => js.toLowerCase() === s.toLowerCase())).length} of the required skills.` 
                  : "We compare your skills index to search factors automatically."}
              </p>
            </div>
          </div>

          {/* Related Jobs */}
          {relatedJobs.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Related Openings</h3>
              <div className="space-y-4">
                {relatedJobs.map((rj) => {
                  const rjc = companies.find(c => c.id === rj.companyId);
                  return (
                    <div key={rj.id} className="text-xs group">
                      <Link href={`/jobs/${rj.id}`} className="block">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors line-clamp-1">{rj.title}</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">{rjc?.name} | {rj.location}</p>
                        <p className="text-[10px] font-bold text-primary mt-1">${rj.salaryMin.toLocaleString()} - ${rj.salaryMax.toLocaleString()}</p>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Apply Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 relative">
            <button 
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm sm:text-base font-extrabold text-slate-850 dark:text-white mb-4 flex items-center space-x-1">
              <Sparkles className="h-4.5 w-4.5 text-secondary" />
              <span>Easy Apply: {job.title}</span>
            </h3>

            <form onSubmit={handleApplySubmit} className="space-y-4 text-xs text-left">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Resume Link</label>
                <input
                  type="text"
                  placeholder="https://example.com/resume.pdf"
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Cover Letter Introduction</label>
                <textarea
                  placeholder="Why are you a good fit?"
                  rows={4}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-semibold shadow-md"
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
