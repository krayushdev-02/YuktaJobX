'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  User, 
  Building, 
  Users, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export default function DashboardHub() {
  const { currentRole, switchRole } = useApp();

  const dashboards = [
    {
      role: 'JOB_SEEKER' as const,
      title: 'Job Seeker Dashboard',
      description: 'Manage your applications, build and analyze your resume, and track interviews.',
      href: '/dashboard/seeker',
      icon: User,
      color: 'from-blue-500 to-indigo-600',
      badge: 'Job Hunting'
    },
    {
      role: 'EMPLOYER' as const,
      title: 'Employer Portal',
      description: 'Post and moderate jobs, view metrics, change candidate status, and schedule interviews.',
      href: '/dashboard/employer',
      icon: Building,
      color: 'from-purple-500 to-pink-600',
      badge: 'Hiring Management'
    },
    {
      role: 'RECRUITER' as const,
      title: 'Recruiter Search Queue',
      description: 'Run keyword queries on candidate pools and use AI to rank candidate lists.',
      href: '/dashboard/recruiter',
      icon: Users,
      color: 'from-cyan-500 to-teal-600',
      badge: 'Talent Acquisition'
    },
    {
      role: 'ADMIN' as const,
      title: 'Admin Control Center',
      description: 'Audit safety logs, verify company profiles, and moderate listings.',
      href: '/dashboard/admin',
      icon: ShieldCheck,
      color: 'from-amber-500 to-orange-600',
      badge: 'Platform Governance'
    }
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 text-center relative">
      {/* Background blobs */}
      <div className="bg-glow-blob top-10 left-1/3 w-80 h-80 bg-primary" />
      
      <div className="relative z-10 space-y-4 mb-12">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Select Your <span className="text-gradient">Dashboard Perspective</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
          Explore the platform from the perspective of candidates, hiring managers, sourcers, or moderators. Click any option to simulate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {dashboards.map((dash) => {
          const Icon = dash.icon;
          const active = currentRole === dash.role;

          return (
            <div 
              key={dash.role} 
              className={`glass-card p-6 sm:p-8 rounded-3xl border text-left flex flex-col justify-between hover:scale-102 transition-all ${
                active 
                  ? 'border-primary ring-2 ring-primary/45 shadow-xl' 
                  : 'border-slate-200/50 dark:border-slate-800/50'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${dash.color} text-white flex items-center justify-center shadow-lg shadow-primary/10`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    active 
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {dash.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center">
                  <span>{dash.title}</span>
                  {active && <Sparkles className="h-4 w-4 text-secondary ml-1.5 animate-pulse" />}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {dash.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <button
                  onClick={() => switchRole(dash.role)}
                  className={`text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer ${
                    active 
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200' 
                      : 'text-primary dark:text-accent hover:bg-primary/5'
                  }`}
                >
                  {active ? 'Selected Role' : 'Set as Active Role'}
                </button>
                <Link
                  href={dash.href}
                  className="inline-flex items-center space-x-1 text-xs font-bold text-primary dark:text-accent hover:underline"
                >
                  <span>Enter Dashboard</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
