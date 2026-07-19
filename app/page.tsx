'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  Briefcase, 
  TrendingUp, 
  Award, 
  Users, 
  Building, 
  GraduationCap, 
  MessageCircle,
  HelpCircle,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { jobs, companies, faqs } = useApp();
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchLocation, setSearchLocation] = useState<string>('');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/jobs?query=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(searchLocation)}`);
  };

  const featuredJobs = jobs.filter(j => j.isFeatured).slice(0, 3);
  const categories = [
    { name: 'Software Development', icon: Briefcase, count: '1,420 jobs', query: 'Software' },
    { name: 'Artificial Intelligence', icon: Sparkles, count: '480 jobs', query: 'AI' },
    { name: 'DevOps & Cloud', icon: TrendingUp, count: '290 jobs', query: 'DevOps' },
    { name: 'UI / UX Design', icon: Award, count: '310 jobs', query: 'UI' },
    { name: 'Finance & Banking', icon: Users, count: '520 jobs', query: 'Finance' },
    { name: 'Data Science', icon: GraduationCap, count: '390 jobs', query: 'Data' }
  ];

  const testimonials = [
    {
      name: "Marcus Aurelius",
      role: "AI Lead at FutureCorp",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "YuktaJobX's AI Resume Analyzer helped me double my interview rate in just a week! The feedback was incredibly accurate."
    },
    {
      name: "Sarah Jenkins",
      role: "Recruiting Manager",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "Candidate ranking pipelines are phenomenal. Filtering 500 resumes now takes less than five minutes."
    }
  ];

  return (
    <div className="relative isolate overflow-hidden min-h-screen">
      
      {/* Background neon blobs */}
      <div className="bg-glow-blob top-20 left-1/4 w-96 h-96 bg-primary animate-pulse-slow" />
      <div className="bg-glow-blob top-40 right-1/4 w-80 h-80 bg-secondary animate-float" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-[10px] sm:text-xs font-bold text-slate-800 dark:text-slate-200">
              The First Fully Autonomous AI Hiring Engine
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Find Your Dream Career <br className="hidden sm:inline" />
            <span className="text-gradient">Faster & Smarter</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            YuktaJobX incorporates intelligent matching algorithms, instant cover letter creators, and mock voice coach engines to streamline your next career transition.
          </p>

          {/* Search Box */}
          <form 
            onSubmit={handleSearchSubmit}
            className="glass-card max-w-2xl mx-auto p-2 rounded-2xl flex flex-col md:flex-row gap-2 border border-slate-200/50 dark:border-slate-800/50"
          >
            <div className="flex-1 flex items-center space-x-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800">
              <Search className="h-4.5 w-4.5 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Job title, skills, or company"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 outline-none text-xs dark:text-white"
              />
            </div>
            
            <div className="flex-1 flex items-center space-x-2 px-3 py-2">
              <MapPin className="h-4.5 w-4.5 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="City, state, or remote"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full bg-transparent border-0 outline-none text-xs dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="bg-primary hover:bg-primary-dark text-white rounded-xl px-6 py-2.5 text-xs font-semibold shadow-md shadow-primary/20 transition-all flex items-center justify-center space-x-1 cursor-pointer"
            >
              <span>Search</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* POPULAR CATEGORIES */}
        <div className="mt-24">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-3">
            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Popular Job Categories</h2>
              <p className="text-xs text-slate-500 mt-1">Explore high-volume paths backed by daily active job updates.</p>
            </div>
            <Link href="/jobs" className="text-xs font-bold text-primary dark:text-accent hover:underline flex items-center space-x-0.5">
              <span>View All Categories</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={idx}
                  href={`/jobs?query=${encodeURIComponent(cat.query)}`}
                  className="glass-card p-5 rounded-2xl flex flex-col justify-between items-center text-center hover:scale-102"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-accent mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{cat.name}</h3>
                    <p className="text-[10px] text-slate-500 mt-1">{cat.count}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* FEATURED JOBS */}
        <div className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Featured Openings</h2>
            <p className="text-xs sm:text-sm text-slate-500">Premium verified employers offering top compensation packages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredJobs.map((job) => {
              const companyObj = companies.find(c => c.id === job.companyId);
              return (
                <div key={job.id} className="glass-card p-6 rounded-2xl flex flex-col justify-between border-l-4 border-l-secondary">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={companyObj?.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100"} 
                          alt={companyObj?.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">{companyObj?.name}</h4>
                          <span className="inline-flex items-center text-[9px] font-bold text-secondary bg-secondary/10 px-1.5 py-0.5 rounded mt-0.5">
                            AI Featured
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-primary dark:text-accent bg-primary/10 px-2 py-0.5 rounded-full">
                        {job.workMode}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 hover:text-primary transition-colors">
                      <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
                      {job.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.skillsRequired.slice(0, 3).map((skill, sIdx) => (
                        <span key={sIdx} className="text-[10px] font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} / yr
                    </span>
                    <Link 
                      href={`/jobs/${job.id}`}
                      className="text-xs font-bold text-primary dark:text-accent hover:underline flex items-center space-x-0.5"
                    >
                      <span>Detail</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RESUME BUILDER CTA */}
        <div className="mt-24 rounded-3xl bg-gradient-to-r from-primary to-secondary p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl shadow-primary/15">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="inline-flex items-center space-x-1 bg-white/20 rounded-full px-3 py-1 text-[10px] font-bold">
              <Sparkles className="h-3 w-3" />
              <span>Free AI Tooling</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold">Design an ATS-Optimized Resume</h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Upload your current resume file to receive a metric analyzer score, identifying missing high-intent hiring tags and generating PDF formats instantly.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link 
                href="/ai/resume-analyzer"
                className="bg-white text-slate-900 font-bold rounded-xl px-5 py-2.5 text-xs shadow-md hover:bg-slate-100 transition-colors"
              >
                Analyze Existing Resume
              </Link>
              <Link 
                href="/resume-builder"
                className="bg-transparent border border-white/30 text-white font-bold rounded-xl px-5 py-2.5 text-xs hover:bg-white/10 transition-colors"
              >
                Create New Resume
              </Link>
            </div>
          </div>
        </div>

        {/* TESTIMONIALS */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center space-x-4 mt-6">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs ACCORDION */}
        <div className="mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center space-x-2">
              <HelpCircle className="h-5 w-5 text-primary animate-bounce" />
              <span>Frequently Asked Questions</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">Everything you need to know about our smart platform.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <div 
                key={faq.id} 
                className="glass-card rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                  className="w-full text-left p-5 flex justify-between items-center hover:bg-slate-100/10 transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">{faq.question}</span>
                  <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${activeFaq === faq.id ? 'transform rotate-180' : ''}`} />
                </button>
                {activeFaq === faq.id && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100/10 leading-relaxed animate-in slide-in-from-top-1">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
