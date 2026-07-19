'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Company } from '@/services/mockData';
import { 
  Building, 
  Search, 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  Users,
  CheckCircle2,
  Bookmark
} from 'lucide-react';

export default function CompaniesPage() {
  const { companies, jobs } = useApp();
  const [search, setSearch] = useState<string>('');

  const filtered = companies.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 text-left relative">
      <div className="bg-glow-blob top-10 left-1/4 w-80 h-80 bg-primary/10" />

      <div className="relative z-10 space-y-3 mb-10 text-center max-w-xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Explore <span className="text-gradient">Featured Companies</span></h1>
        <p className="text-xs text-slate-500">Discover benefits, cultural alignments, and active jobs from top hiring companies.</p>
        
        {/* Search */}
        <div className="flex items-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-2.5 rounded-xl text-xs max-w-md mx-auto">
          <Search className="h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search company name or industry..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent outline-none dark:text-white"
          />
        </div>
      </div>

      {/* Grid of Companies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {filtered.map((comp) => {
          const companyJobs = jobs.filter(j => j.companyId === comp.id && j.status === 'OPEN');
          return (
            <div key={comp.id} className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between hover:scale-102 transition-all">
              <div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex items-center space-x-3">
                    {comp.logoUrl && <img src={comp.logoUrl} alt={comp.name} className="w-12 h-12 rounded-xl object-cover border border-slate-100 dark:border-slate-800 shadow-sm" />}
                    <div>
                      <h3 className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm flex items-center">
                        <span>{comp.name}</span>
                        {comp.verified && <CheckCircle2 className="h-4 w-4 text-blue-500 ml-1 fill-current dark:fill-none" />}
                      </h3>
                      <p className="text-[10px] text-slate-400">{comp.industry} • {comp.size}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full">
                    ★ {comp.rating}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {comp.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {comp.benefits.slice(0, 3).map((b, bIdx) => (
                    <span key={bIdx} className="text-[9px] font-bold bg-slate-50 dark:bg-slate-850 px-2 py-0.5 rounded text-slate-655 dark:text-slate-400">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  {companyJobs.length} active openings
                </span>
                <Link 
                  href={`/companies/${comp.id}`}
                  className="text-primary dark:text-accent font-bold hover:underline flex items-center space-x-0.5"
                >
                  <span>Culture & Jobs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
