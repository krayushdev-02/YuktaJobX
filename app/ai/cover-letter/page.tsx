'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { aiService } from '@/services/ai';
import { 
  Sparkles, 
  ArrowLeft, 
  FileText, 
  Send, 
  Copy, 
  Check, 
  RefreshCw,
  Edit2
} from 'lucide-react';

export default function CoverLetterGenerator() {
  const { userProfile } = useApp();

  const [jobTitle, setJobTitle] = useState<string>('Senior Full Stack Engineer');
  const [companyName, setCompanyName] = useState<string>('YuktaCorp AI');
  const [skillsText, setSkillsText] = useState<string>('React, Next.js, TypeScript, SQL');
  const [loading, setLoading] = useState<boolean>(false);
  const [coverLetter, setCoverLetter] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const skillsArray = skillsText.split(',').map(s => s.trim());
      const response = await aiService.generateCoverLetter(
        userProfile?.fullName || 'Alex Rivera',
        skillsArray,
        jobTitle,
        companyName
      );
      setCoverLetter(response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 text-left relative">
      <div className="bg-glow-blob top-10 right-1/4 w-80 h-80 bg-secondary/20" />

      <div className="relative z-10 mb-8">
        <Link href="/dashboard" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">AI Cover Letter Generator</h1>
        <p className="text-xs text-slate-500">Draft high-converting personalized cover letters targeted to individual roles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Side: Inputs */}
        <div className="md:col-span-5 space-y-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
            <form onSubmit={handleGenerate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-350 mb-1">Target Job Title</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-355 mb-1">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-360 mb-1">Skills to Highlight (comma separated)</label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-white py-3 font-bold hover:opacity-90 flex items-center justify-center space-x-1 cursor-pointer shadow-md"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Writing Cover Letter...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4.5 w-4.5 text-accent animate-pulse" />
                    <span>Generate Letter</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Output letter */}
        <div className="md:col-span-7">
          {coverLetter ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Output Draft</span>
                <button
                  onClick={handleCopy}
                  className="rounded-xl border border-slate-250 dark:border-slate-800 px-3.5 py-1.5 text-xs font-bold hover:bg-slate-50 dark:text-white flex items-center space-x-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-success" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500" />
                      <span>Copy Letter</span>
                    </>
                  )}
                </button>
              </div>

              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={16}
                className="w-full bg-transparent border-0 resize-none outline-none text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans"
              />
            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400">Letter Pending</h3>
              <p className="text-xs text-slate-500 mt-1">Provide target company inputs and click generate.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
