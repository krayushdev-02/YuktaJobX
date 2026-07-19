'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { aiService, CareerAdvisorResult } from '@/services/ai';
import { 
  Sparkles, 
  ArrowLeft, 
  Award, 
  DollarSign, 
  Map, 
  BookOpen, 
  RefreshCw,
  GitCommit,
  CheckSquare
} from 'lucide-react';

export default function CareerAdvisor() {
  const { userProfile } = useApp();

  const [currentRole, setCurrentRole] = useState<string>(userProfile?.title || 'Junior React Developer');
  const [targetRole, setTargetRole] = useState<string>('Staff Platform Engineer (Kubernetes)');
  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<CareerAdvisorResult | null>(null);

  const handlePlanCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userSkills = userProfile?.skills || [];
      const response = await aiService.generateCareerRoadmap(currentRole, targetRole, userSkills);
      setResults(response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 text-left relative">
      <div className="bg-glow-blob top-10 right-1/4 w-80 h-80 bg-secondary/15 animate-float" />

      <div className="relative z-10 mb-8">
        <Link href="/dashboard" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">AI Career Roadmap Advisor</h1>
        <p className="text-xs text-slate-500">Calculate custom technical learning roadmaps and index predictive salary ranges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Side: Inputs */}
        <div className="md:col-span-5 space-y-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
            <form onSubmit={handlePlanCareer} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-350 mb-1">Current Job Title</label>
                <input
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-355 mb-1">Target Desired Title</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-white py-3 font-bold hover:opacity-90 flex items-center justify-center space-x-1.5 cursor-pointer shadow-md"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Mapping Career Roadmaps...</span>
                  </>
                ) : (
                  <>
                    <Map className="h-4.5 w-4.5 text-accent animate-pulse" />
                    <span>Map Transition Roadmap</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Roadmap steps output */}
        <div className="md:col-span-7">
          {results ? (
            <div className="space-y-6">
              
              {/* Predicted Salary box */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0 border border-emerald-555/20">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div className="text-xs">
                  <span className="font-bold text-slate-800 dark:text-white block">Predicted Target Salary</span>
                  <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                    ${results.salaryPrediction.min.toLocaleString()} - ${results.salaryPrediction.max.toLocaleString()} / year
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{results.salaryPrediction.explanation}</p>
                </div>
              </div>

              {/* Timeline Roadmap */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
                <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2 flex items-center">
                  <Sparkles className="h-4.5 w-4.5 text-secondary mr-1 animate-pulse" />
                  Transition Timeline Phases
                </h4>

                <div className="space-y-6 pl-2 relative border-l border-slate-200 dark:border-slate-800 ml-2">
                  {results.roadmap.map((step) => (
                    <div key={step.step} className="relative pl-6 text-xs text-left">
                      <div className="absolute -left-[14px] top-1 bg-white dark:bg-slate-900 border border-primary text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-bold text-primary">
                        {step.step}
                      </div>
                      
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{step.title}</h4>
                      
                      <div className="mt-2 flex flex-wrap gap-1">
                        {step.skills.map((s, sIdx) => (
                          <span key={sIdx} className="text-[10px] bg-slate-100 dark:bg-slate-850 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400 font-semibold">
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-2.5 text-[10px] text-slate-500 leading-normal flex items-start space-x-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Recommended Resource: {step.resources.join(', ')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Checklist */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 text-xs">
                <h4 className="font-bold text-slate-800 dark:text-white mb-3">Recommended Certifications</h4>
                <div className="space-y-2">
                  {results.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-slate-655 dark:text-slate-355 font-semibold">
                      <CheckSquare className="h-4.5 w-4.5 text-primary" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <Map className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-sm font-bold text-slate-655 dark:text-slate-400">Map Pending</h3>
              <p className="text-xs text-slate-500 mt-1">Submit your current and target career roles to compute steps.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
