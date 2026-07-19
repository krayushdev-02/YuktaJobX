'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Company, Job } from '@/services/mockData';
import { 
  Building, 
  ArrowLeft, 
  MapPin, 
  Users, 
  Globe, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function CompanyDetailPage() {
  const params = useParams();
  const { id } = params;
  const { companies, jobs } = useApp();

  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {
    if (id) {
      const found = companies.find(c => c.id === id);
      setCompany(found || null);
    }
  }, [id, companies]);

  if (!company) {
    return (
      <div className="mx-auto max-w-xl text-center py-20">
        <h2 className="text-xl font-bold">Company Profile Not Found</h2>
        <Link href="/companies" className="mt-4 inline-flex items-center text-xs font-bold text-primary hover:underline">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to directory
        </Link>
      </div>
    );
  }

  const companyJobs = jobs.filter(j => j.companyId === company.id && j.status === 'OPEN');

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 text-left">
      
      {/* Back button */}
      <Link href="/companies" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-6">
        <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Directory
      </Link>

      {/* Cover and header card */}
      <div className="glass-panel rounded-3xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden mb-8">
        <div className="h-44 w-full relative">
          <img src={company.coverUrl} alt={company.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        <div className="p-6 relative pt-0 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 -mt-10">
          <div className="flex items-end space-x-4">
            <img 
              src={company.logoUrl} 
              alt={company.name} 
              className="w-20 h-20 rounded-2xl object-cover bg-white p-1 border-2 border-white dark:border-slate-800 shadow-md relative z-10"
            />
            <div className="pb-1 text-slate-900 dark:text-white">
              <h1 className="text-xl sm:text-2xl font-extrabold flex items-center">
                <span>{company.name}</span>
                {company.verified && <CheckCircle2 className="h-5 w-5 text-blue-500 ml-1.5 fill-current dark:fill-none" />}
              </h1>
              <p className="text-xs text-slate-500 mt-1 flex items-center">
                <MapPin className="h-3.5 w-3.5 mr-1" />
                {company.locations[0] || 'San Francisco, CA'}
              </p>
            </div>
          </div>

          <a 
            href={company.website}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-primary hover:bg-primary-dark text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-primary/10 flex items-center space-x-1 cursor-pointer"
          >
            <Globe className="h-4 w-4" />
            <span>Visit Website</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left main info */}
        <div className="md:col-span-8 space-y-6">
          
          {/* About us */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">About Us</h3>
            <p className="text-xs text-slate-655 dark:text-slate-350 leading-relaxed">{company.description}</p>
          </div>

          {/* Culture */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Our Culture & Goals</h3>
            <p className="text-xs text-slate-655 dark:text-slate-350 leading-relaxed">{company.culture}</p>
          </div>

          {/* Active Job Openings list */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
              <Sparkles className="h-4.5 w-4.5 text-secondary mr-1 animate-pulse" />
              <span>Open Positions ({companyJobs.length})</span>
            </h3>

            {companyJobs.length === 0 ? (
              <div className="glass-panel p-8 text-center rounded-2xl text-xs text-slate-500">
                No active job postings.
              </div>
            ) : (
              companyJobs.map((j) => (
                <div key={j.id} className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-extrabold text-slate-800 dark:text-white text-sm sm:text-base hover:underline">
                      <Link href={`/jobs/${j.id}`}>{j.title}</Link>
                    </h4>
                    <p className="text-slate-500 mt-1 font-semibold">{j.location} • {j.workMode} • {j.jobType.replace('_', ' ')}</p>
                    <p className="text-[10px] font-bold text-primary mt-1.5">${j.salaryMin.toLocaleString()} - ${j.salaryMax.toLocaleString()}</p>
                  </div>
                  <Link 
                    href={`/jobs/${j.id}`}
                    className="p-2 border border-slate-200 dark:border-slate-850 bg-slate-50/50 rounded-xl hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right side specifications pane */}
        <div className="md:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 text-xs text-slate-600 dark:text-slate-355 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">Company Specs</h3>
            
            <div className="space-y-3.5 leading-normal">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Industry</span>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{company.industry}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Employee Size</span>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{company.size}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Locations</span>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{company.locations.join(', ')}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Rating Score</span>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5 text-amber-500">★ {company.rating} / 5.0</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Benefits Checklist</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-medium">
              {company.benefits.map((b, idx) => (
                <li key={idx} className="flex items-center space-x-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
}
