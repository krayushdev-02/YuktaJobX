'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Send, Globe, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-400 border-t border-slate-800 py-12 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary text-white shadow-md shadow-primary/20">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-wide">
                YuktaJobX
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Enterprise-grade AI-powered job portal matching top global talent with high-impact roles through deep predictive matching models.
            </p>
            <div className="flex space-x-3 text-slate-500">
              <a href="#" className="hover:text-white transition-colors"><Globe className="h-4 w-4" /></a>
              <a href="#" className="hover:text-white transition-colors"><Mail className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Job Seekers Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Job Seekers</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link></li>
              <li><Link href="/ai/career-advisor" className="hover:text-white transition-colors">AI Career Roadmap</Link></li>
              <li><Link href="/ai/resume-analyzer" className="hover:text-white transition-colors">Resume ATS Score</Link></li>
              <li><Link href="/ai/interview-coach" className="hover:text-white transition-colors">AI Interview Coach</Link></li>
            </ul>
          </div>

          {/* Employers Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Employers</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li>
              <li><Link href="/dashboard/employer" className="hover:text-white transition-colors">Post a Job</Link></li>
              <li><Link href="/companies" className="hover:text-white transition-colors">Company Directory</Link></li>
              <li><Link href="/dashboard/recruiter" className="hover:text-white transition-colors">Talent Pipelines</Link></li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Stay Updated</h3>
            <p className="text-xs text-slate-400 leading-normal">
              Receive notifications for trending jobs and career advice digests.
            </p>
            <form onSubmit={handleSubscribe} className="flex max-w-sm rounded-lg overflow-hidden border border-slate-800 bg-slate-950 p-1">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-3 py-1.5 text-xs text-white focus:outline-none placeholder-slate-600"
                required
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-primary-dark text-white p-2 rounded-md transition-all flex items-center justify-center cursor-pointer"
              >
                <Send className="h-3 w-3" />
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] font-bold text-success animate-pulse">Subscribed successfully!</p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} YuktaJobX Systems Inc. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <Link href="/contact" className="hover:text-slate-300">Support Desk / Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
