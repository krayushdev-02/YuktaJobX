'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  FileText, 
  Sparkles, 
  Plus, 
  Trash2, 
  Download, 
  Check, 
  User, 
  Briefcase, 
  GraduationCap, 
  ArrowLeft,
  Printer
} from 'lucide-react';

export default function ResumeBuilder() {
  const { userProfile, updateProfile } = useApp();

  const [activeTemplate, setActiveTemplate] = useState<'ELEGANT' | 'MODERN'>('ELEGANT');
  
  // Inputs matching userProfile
  const [fullName, setFullName] = useState<string>(userProfile?.fullName || 'Alex Rivera');
  const [title, setTitle] = useState<string>(userProfile?.title || 'Senior Full Stack Engineer');
  const [bio, setBio] = useState<string>(userProfile?.bio || 'Passionate developer specialized in React and Node.');
  const [location, setLocation] = useState<string>(userProfile?.location || 'San Francisco, CA');
  const [website, setWebsite] = useState<string>(userProfile?.website || 'https://alexrivera.dev');
  
  // Skills list state
  const [skills, setSkills] = useState<string[]>(userProfile?.skills || ['React', 'TypeScript', 'Node.js']);
  const [newSkill, setNewSkill] = useState<string>('');

  const [experience, setExperience] = useState<any[]>(userProfile?.experience as any[] || [
    { id: "1", title: "Senior Frontend Engineer", company: "Innovate LLC", start: "2024-03", end: "Present", description: "Migrated layouts to Next.js App Router." }
  ]);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      const updated = [...skills, newSkill.trim()];
      setSkills(updated);
      setNewSkill('');
      if (updateProfile) updateProfile({ skills: updated });
    }
  };

  const handleRemoveSkill = (skill: string) => {
    const updated = skills.filter(s => s !== skill);
    setSkills(updated);
    if (updateProfile) updateProfile({ skills: updated });
  };

  const handleAddExperience = () => {
    const newExp = {
      id: Date.now().toString(),
      title: "Software Engineer",
      company: "Acme Corp",
      start: "2022-01",
      end: "2024-01",
      description: "Collaborated in creating clean components."
    };
    const updated = [...experience, newExp];
    setExperience(updated);
    if (updateProfile) updateProfile({ experience: updated });
  };

  const handleRemoveExperience = (id: string) => {
    const updated = experience.filter(exp => exp.id !== id);
    setExperience(updated);
    if (updateProfile) updateProfile({ experience: updated });
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const aiSuggestions = [
    "Under Experience: replace 'Collaborated in creating clean components' with 'Authored 45+ reusable React elements decreasing bundle sizes by 12%'.",
    "Add cloud hosting keyword tags like 'AWS' or 'Docker' to score better with ATS parsers."
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 print:p-0 print:bg-white text-left">
      
      {/* Header bar (hidden on print) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 print:hidden">
        <div>
          <Link href="/dashboard" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
            <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Dashboard
          </Link>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">AI Resume Builder</h1>
          <p className="text-xs text-slate-500">Construct and preview multi-template resumes with smart AI improvements.</p>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTemplate(activeTemplate === 'ELEGANT' ? 'MODERN' : 'ELEGANT')}
            className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-850 dark:text-white cursor-pointer"
          >
            Template: {activeTemplate}
          </button>
          <button
            onClick={handlePrint}
            className="rounded-xl bg-primary hover:bg-primary-dark text-white px-5 py-2.5 text-xs font-bold shadow-md flex items-center space-x-1 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Workspace splits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Form Editor (hidden on print) */}
        <div className="lg:col-span-5 space-y-6 print:hidden">
          
          {/* Personal Info Box */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase flex items-center">
              <User className="h-4 w-4 mr-1 text-primary" />
              <span>Contact details</span>
            </h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-500 mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-500 mb-1">Professional Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-500 mb-1">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-500 mb-1">Website</label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-500 mb-1">Summary / Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 outline-none dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Skills Form */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase">Technical Skills</h3>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="e.g. Docker"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3.5 py-2 text-xs outline-none dark:text-white"
              />
              <button
                onClick={handleAddSkill}
                className="bg-primary text-white p-2 rounded-xl hover:bg-primary-dark cursor-pointer flex items-center justify-center"
              >
                <Plus className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {skills.map((s) => (
                <span key={s} className="inline-flex items-center text-[10px] font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                  <span>{s}</span>
                  <button onClick={() => handleRemoveSkill(s)} className="ml-1 text-rose-500 hover:text-rose-700">×</button>
                </span>
              ))}
            </div>
          </div>

          {/* Experience Form */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase flex items-center">
                <Briefcase className="h-4 w-4 mr-1 text-primary" />
                <span>Work Experience</span>
              </h3>
              <button 
                onClick={handleAddExperience}
                className="text-[10px] font-bold text-primary hover:underline flex items-center space-x-0.5 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </div>
            
            <div className="space-y-4 text-xs">
              {experience.map((exp) => (
                <div key={exp.id} className="p-3 bg-slate-50/50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2 relative">
                  <button 
                    onClick={() => handleRemoveExperience(exp.id)}
                    className="absolute top-3 right-3 text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-white">{exp.company}</span>
                    <p className="text-[10px] text-slate-400">{exp.title} ({exp.start} - {exp.end})</p>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Advisor Panel */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10 space-y-2">
            <span className="text-xs font-extrabold text-slate-800 dark:text-white flex items-center space-x-1">
              <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
              <span>AI Formatting Advisor</span>
            </span>
            <ul className="list-disc pl-4 text-[10px] text-slate-500 dark:text-slate-400 space-y-1">
              {aiSuggestions.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Side: LIVE PREVIEW CONTAINER */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl text-slate-800 print:shadow-none print:border-0 print:p-0">
          {activeTemplate === 'ELEGANT' ? (
            // Elegant Clean Template
            <div className="space-y-6 text-xs text-slate-800 text-left font-serif">
              <div className="text-center space-y-1.5 pb-4 border-b border-slate-200">
                <h2 className="text-2xl font-semibold uppercase tracking-widest text-slate-900">{fullName}</h2>
                <p className="text-xs italic text-slate-500 tracking-wide">{title}</p>
                <div className="text-[10px] text-slate-400 space-x-3">
                  <span>{location}</span>
                  <span>•</span>
                  <span>{website}</span>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2 border-b border-slate-100 pb-1">Professional Summary</h3>
                <p className="leading-relaxed italic text-slate-600 font-sans">{bio}</p>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2 border-b border-slate-100 pb-1">Professional Experience</h3>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id} className="space-y-1 font-sans">
                      <div className="flex justify-between items-center font-bold text-slate-900">
                        <span>{exp.title}</span>
                        <span className="text-[10px] font-medium text-slate-400">{exp.start} - {exp.end}</span>
                      </div>
                      <p className="text-[10px] font-semibold text-slate-500">{exp.company}</p>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-1">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2 border-b border-slate-100 pb-1">Core Competencies</h3>
                <div className="flex flex-wrap gap-2 pt-1 font-sans">
                  {skills.map((s) => (
                    <span key={s} className="border border-slate-200 px-2 py-0.5 text-[10px] rounded text-slate-600">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Modern Visual Template
            <div className="space-y-6 text-xs text-slate-800 text-left font-sans">
              <div className="flex justify-between items-start pb-6 border-b border-slate-100">
                <div className="space-y-1">
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{fullName}</h2>
                  <p className="text-sm font-bold text-primary">{title}</p>
                  <p className="text-[10px] text-slate-400">{location}</p>
                </div>
                <div className="text-[10px] text-right font-medium text-slate-500">
                  <a href={website} className="hover:underline">{website}</a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 space-y-6">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2.5">Executive Summary</h3>
                    <p className="leading-relaxed text-slate-600 text-[11px]">{bio}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">Employment</h3>
                    <div className="space-y-4">
                      {experience.map((exp) => (
                        <div key={exp.id} className="space-y-1">
                          <h4 className="font-extrabold text-slate-850">{exp.title}</h4>
                          <div className="flex justify-between text-[10px] text-slate-400">
                            <span>{exp.company}</span>
                            <span>{exp.start} - {exp.end}</span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-relaxed mt-1">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 space-y-6">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2.5">Skills</h3>
                    <div className="flex flex-wrap gap-1">
                      {skills.map((s) => (
                        <span key={s} className="bg-slate-100 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-600">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
