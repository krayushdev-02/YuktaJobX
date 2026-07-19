'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { aiService, ResumeAnalysisResult } from '@/services/ai';
import { 
  Sparkles, 
  ArrowLeft, 
  FileText, 
  Upload, 
  Cpu, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw,
  Award,
  BookOpen
} from 'lucide-react';

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<ResumeAnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setLoading(true);
    try {
      const response = await aiService.analyzeResume(resumeText);
      setResults(response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setResumeText('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 text-left relative">
      
      {/* Glow blobs */}
      <div className="bg-glow-blob top-10 left-1/4 w-82 h-82 bg-primary/20" />

      <div className="relative z-10 mb-8">
        <Link href="/dashboard" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">AI ATS Resume Score Analyzer</h1>
        <p className="text-xs text-slate-500">Scan and score your resume against parsing algorithms to maximize response conversion.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Side: Upload Form */}
        <div className="md:col-span-6 space-y-6">
          {!results ? (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <form onSubmit={handleAnalyze} className="space-y-4">
                <div className="flex items-center space-x-2 text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
                  <Upload className="h-4.5 w-4.5 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider">Paste Resume Content</span>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-500">Resume Plain Text</label>
                  <textarea
                    placeholder="Paste the full contents of your CV or portfolio here..."
                    rows={12}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-3 text-xs outline-none focus:ring-1 focus:ring-primary dark:text-white placeholder-slate-400"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-white py-3 text-xs font-bold shadow-md shadow-primary/10 hover:opacity-90 flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Running Neural ATS Scanners...</span>
                    </>
                  ) : (
                    <>
                      <Cpu className="h-4.5 w-4.5 text-accent" />
                      <span>Start ATS Analysis</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 text-center space-y-4">
              <Cpu className="h-10 w-10 text-primary mx-auto animate-pulse" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Analysis Complete</h3>
              <p className="text-xs text-slate-500">Your score was computed based on key indices for software technical standards.</p>
              <button
                onClick={handleReset}
                className="px-4 py-2 border border-slate-250 dark:border-slate-800 rounded-xl text-xs font-bold hover:bg-slate-50 dark:text-white cursor-pointer"
              >
                Scan Another Resume
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Analysis Results Dashboard */}
        <div className="md:col-span-6">
          {results ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-6">
              
              {/* Header metrics */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Overall Rating</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">{results.score} / 100</div>
                </div>

                <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                  results.atsCompatibility === 'High' ? 'bg-success/15 text-success' :
                  results.atsCompatibility === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                  'bg-rose-500/10 text-rose-500'
                }`}>
                  ATS Fit: {results.atsCompatibility}
                </span>
              </div>

              {/* Keyword Density */}
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Missing High-Intent Keywords</h4>
                <div className="flex flex-wrap gap-1.5">
                  {results.missingKeywords.map((kw, idx) => (
                    <span key={idx} className="inline-flex items-center text-[10px] font-semibold text-rose-600 bg-rose-500/10 px-2.5 py-1 rounded-lg">
                      <AlertCircle className="h-3.5 w-3.5 mr-1" />
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Radial Formatting index */}
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Formatting score: {results.formattingScore}%</h4>
                <div className="w-full h-2 bg-slate-150 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${results.formattingScore}%` }} />
                </div>
              </div>

              {/* Action Recommendations */}
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">AI Action Checklist</h4>
                <div className="space-y-3">
                  {results.suggestions.map((s, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-355 leading-relaxed">
                      <CheckCircle className="h-4.5 w-4.5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <Sparkles className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400">Scan Pending</h3>
              <p className="text-xs text-slate-500 mt-1">Provide cv content to display real-time evaluation scores.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
