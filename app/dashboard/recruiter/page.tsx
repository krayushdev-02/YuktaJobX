'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Profile } from '@/services/mockData';
import { 
  Users, 
  Search, 
  MapPin, 
  Sparkles, 
  FileText, 
  Mail, 
  Phone, 
  Send, 
  Filter,
  CheckCircle,
  TrendingUp,
  Sliders
} from 'lucide-react';

export default function RecruiterDashboard() {
  const { 
    currentUser, 
    jobs, 
    companies, 
    switchRole 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [skillFilter, setSkillFilter] = useState<string>('');
  const [selectedCandidate, setSelectedCandidate] = useState<Profile | null>(null);

  // Enforce correct role view in demo mode
  useEffect(() => {
    if (currentUser && currentUser.role !== 'RECRUITER') {
      switchRole('RECRUITER');
    }
  }, [currentUser]);

  // Mock a candidates list since profiles table represents job seekers
  const candidates: Profile[] = [
    {
      id: "p-seeker",
      userId: "u-seeker",
      fullName: "Alex Rivera",
      title: "Senior Full Stack Engineer",
      bio: "Passionate developer specialized in React, Next.js, and scalable Node.js microservices. Building AI solutions that matter.",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
      resumeUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      resumeParsedText: "Alex Rivera. Senior Full Stack Engineer. Skills: React, Next.js, TypeScript, Node.js, Python, PostgreSQL, REST APIs.",
      skills: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Tailwind CSS"],
      experience: [
        { id: "1", title: "Senior Frontend Engineer", company: "Innovate LLC", start: "2024-03", end: "Present", description: "Migrated layouts to Next.js App Router." }
      ],
      education: [],
      location: "San Francisco, CA",
      website: "https://alexrivera.dev",
      github: "https://github.com/alexrivera",
      linkedin: "https://linkedin.com/in/alexrivera"
    },
    {
      id: "p-cand-2",
      userId: "u-cand-2",
      fullName: "Priya Sharma",
      title: "AI Specialist & Data Engineer",
      bio: "Experienced researcher building vector database representations, RAG frameworks, and prompt evaluation loops.",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      resumeUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      resumeParsedText: "Priya Sharma. AI Specialist. Skills: Python, PyTorch, OpenAI API, LangChain, vector index, PostgreSQL.",
      skills: ["Python", "OpenAI API", "Vector Databases", "LangChain", "SQL", "PyTorch"],
      experience: [
        { id: "1", title: "ML Engineer", company: "NeuralAI Systems", start: "2023-01", end: "Present", description: "Maintained active retrieval indexing configurations." }
      ],
      education: [],
      location: "Bangalore, India",
      website: "",
      github: "",
      linkedin: ""
    }
  ];

  const filteredCandidates = candidates.filter(cand => {
    const matchesQuery = !searchQuery || 
      cand.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.title?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSkill = !skillFilter ||
      cand.skills.some(s => s.toLowerCase().includes(skillFilter.toLowerCase()));

    return matchesQuery && matchesSkill;
  });

  // Default to first match
  useEffect(() => {
    if (filteredCandidates.length > 0 && !selectedCandidate) {
      setSelectedCandidate(filteredCandidates[0]);
    } else if (filteredCandidates.length === 0) {
      setSelectedCandidate(null);
    }
  }, [filteredCandidates]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* Page Title */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 border border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center text-white shadow-md">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Talent Acquisition & Search</h1>
            <p className="text-xs text-slate-500">Query and verify candidate pools utilizing LLM search representations.</p>
          </div>
        </div>
      </div>

      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left pane: search filters & lists */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-3">
            <div className="flex items-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950 p-2 rounded-xl text-xs">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search candidate name or title"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent outline-none dark:text-white"
              />
            </div>
            
            <div className="flex items-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950 p-2 rounded-xl text-xs">
              <Filter className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by skill tag (e.g. Python)"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                className="w-full bg-transparent outline-none dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredCandidates.map((cand) => (
              <div
                key={cand.id}
                onClick={() => setSelectedCandidate(cand)}
                className={`glass-card p-5 rounded-2xl border cursor-pointer transition-all ${
                  selectedCandidate?.id === cand.id 
                    ? 'border-primary ring-1 ring-primary bg-slate-50/50 dark:bg-slate-900/40' 
                    : 'border-slate-200/50 dark:border-slate-800/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img src={cand.avatarUrl} alt={cand.fullName} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{cand.fullName}</h3>
                    <p className="text-[11px] font-semibold text-primary dark:text-accent">{cand.title}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{cand.location}</p>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1">
                  {cand.skills.slice(0, 4).map((s, idx) => (
                    <span key={idx} className="text-[9px] font-semibold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right pane: detailed candidate evaluation */}
        <div className="lg:col-span-7">
          {selectedCandidate ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-6">
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center space-x-4">
                  <img src={selectedCandidate.avatarUrl} alt={selectedCandidate.fullName} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{selectedCandidate.fullName}</h2>
                    <p className="text-xs text-primary dark:text-accent font-semibold">{selectedCandidate.title}</p>
                    <p className="text-[11px] text-slate-400">{selectedCandidate.location}</p>
                  </div>
                </div>
                
                <a 
                  href={selectedCandidate.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-white flex items-center space-x-1"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </div>

              {/* Bio */}
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Profile Bio</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selectedCandidate.bio}</p>
              </div>

              {/* Skill checklist */}
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Technical Skill Matrix</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCandidate.skills.map((s, idx) => (
                    <span key={idx} className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-lg">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experience list */}
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-3">Employment History</h4>
                <div className="space-y-4">
                  {selectedCandidate.experience.map((exp) => (
                    <div key={exp.id} className="text-xs relative pl-4 border-l border-slate-200 dark:border-slate-800">
                      <div className="absolute -left-1 top-1 w-2 h-2 rounded-full bg-primary" />
                      <div className="font-bold text-slate-800 dark:text-slate-200">{exp.title}</div>
                      <div className="text-slate-500 font-semibold">{exp.company} • ({exp.start} - {exp.end})</div>
                      <p className="text-slate-400 mt-1 leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Suggest To Employer panel */}
              <div className="p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl border border-primary/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center">
                    <Sparkles className="h-4 w-4 mr-1 text-secondary" />
                    AI Sourcer Engine
                  </span>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    This candidate demonstrates key alignments for: <b>Senior AI Engineer (YuktaCorp)</b>.
                  </p>
                </div>
                <button
                  onClick={() => alert("Suggested to hiring manager!")}
                  className="rounded-xl bg-gradient-to-r from-primary to-secondary text-white px-5 py-2.5 text-xs font-bold hover:opacity-90 shadow-md cursor-pointer"
                >
                  Suggest to Employer
                </button>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <Users className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <p className="text-xs text-slate-500">No candidate selected. Choose a candidate card to view resume profiles.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
