'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Company, Job } from '@/services/mockData';
import { 
  ShieldCheck, 
  Building, 
  Briefcase, 
  Users, 
  TrendingUp, 
  Check, 
  X, 
  Flag,
  FileText,
  AlertTriangle
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    currentUser, 
    companies, 
    jobs, 
    verifyCompany, 
    verifyJob, 
    switchRole 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'COMPANIES' | 'JOBS' | 'AUDIT'>('COMPANIES');

  // Enforce correct role view in demo mode
  useEffect(() => {
    if (currentUser && currentUser.role !== 'ADMIN') {
      switchRole('ADMIN');
    }
  }, [currentUser]);

  const auditLogs = [
    { id: 1, action: "User Login", user: "employer@yukta.com", details: "Role: EMPLOYER, IP: 192.168.1.45", date: new Date().toLocaleDateString() },
    { id: 2, action: "Apply to Job", user: "seeker@yukta.com", details: "Applied to j-1, Match Score: 88%", date: new Date().toLocaleDateString() },
    { id: 3, action: "Create Job Post", user: "employer@yukta.com", details: "Created listing for Lead Frontend Developer", date: new Date().toLocaleDateString() }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* Title Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 border border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center text-white shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Admin Governance Dashboard</h1>
            <p className="text-xs text-slate-500">Monitor platform metrics, verify companies, and moderate active listings.</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <Users className="h-5 w-5 text-primary mb-3" />
          <div className="text-xs font-semibold text-slate-500">Total Users Registered</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">1,248</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <Building className="h-5 w-5 text-secondary mb-3" />
          <div className="text-xs font-semibold text-slate-500">Registered Companies</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{companies.length}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <Briefcase className="h-5 w-5 text-emerald-500 mb-3" />
          <div className="text-xs font-semibold text-slate-500">Total Listings Active</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{jobs.length}</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
          <TrendingUp className="h-5 w-5 text-amber-500 mb-3" />
          <div className="text-xs font-semibold text-slate-500">Simulated Monthly Rev</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">$4,850</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 pb-px text-xs font-bold text-slate-500 mb-6">
        <button
          onClick={() => setActiveTab('COMPANIES')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'COMPANIES' ? 'border-primary text-primary dark:text-white font-extrabold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Verify Companies
        </button>
        <button
          onClick={() => setActiveTab('JOBS')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'JOBS' ? 'border-primary text-primary dark:text-white font-extrabold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Job Moderation
        </button>
        <button
          onClick={() => setActiveTab('AUDIT')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'AUDIT' ? 'border-primary text-primary dark:text-white font-extrabold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          System Logs
        </button>
      </div>

      {/* Companies Verif Queue */}
      {activeTab === 'COMPANIES' && (
        <div className="space-y-4">
          {companies.map((c) => (
            <div key={c.id} className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center text-xs">
              <div className="flex items-center space-x-3">
                {c.logoUrl && <img src={c.logoUrl} alt={c.name} className="w-9 h-9 rounded-lg object-cover" />}
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-sm">{c.name}</h3>
                  <p className="text-slate-500 mt-0.5">{c.website} • {c.industry}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                  c.verified ? 'bg-success/15 text-success' : 'bg-amber-500/10 text-amber-500'
                }`}>
                  {c.verified ? 'VERIFIED' : 'PENDING'}
                </span>
                <button
                  onClick={() => verifyCompany(c.id)}
                  className={`rounded-xl px-4 py-2 font-bold cursor-pointer transition-colors ${
                    c.verified 
                      ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-500 hover:bg-rose-100' 
                      : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 hover:bg-emerald-100'
                  }`}
                >
                  {c.verified ? 'Revoke Verify' : 'Verify Company'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Jobs moderation queue */}
      {activeTab === 'JOBS' && (
        <div className="space-y-4">
          {jobs.map((job) => {
            const comp = companies.find(c => c.id === job.companyId);
            return (
              <div key={job.id} className="glass-card p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center text-xs">
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-sm">{job.title}</h3>
                  <p className="text-slate-500 mt-0.5">By: {comp?.name} • Location: {job.location}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                    job.verified ? 'bg-success/15 text-success' : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    {job.verified ? 'APPROVED' : 'UNVERIFIED'}
                  </span>
                  <button
                    onClick={() => verifyJob(job.id)}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 font-bold hover:bg-slate-50 dark:hover:bg-slate-850 dark:text-white cursor-pointer"
                  >
                    Toggle Approval
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Audit Logs tab */}
      {activeTab === 'AUDIT' && (
        <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden text-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className="bg-slate-50 dark:bg-slate-900 font-bold text-slate-500">
                <tr>
                  <th className="px-6 py-3 text-left">Action</th>
                  <th className="px-6 py-3 text-left">User</th>
                  <th className="px-6 py-3 text-left">Details</th>
                  <th className="px-6 py-3 text-left">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-600 dark:text-slate-400">
                {auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">{log.action}</td>
                    <td className="px-6 py-4">{log.user}</td>
                    <td className="px-6 py-4">{log.details}</td>
                    <td className="px-6 py-4">{log.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
