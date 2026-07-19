'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { MessageSquare, X, Send, Sparkles, User, Bot, ArrowUpRight } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  links?: { label: string; href: string }[];
}

export const ChatbotAssistant: React.FC = () => {
  const { jobs } = useApp();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: "Hello! I am your YuktaJobX AI Assistant. Ask me to find jobs (e.g. 'Show me React jobs'), write cover letters, analyze your resume, or help you prep for interview questions!",
      links: [
        { label: 'View All Jobs', href: '/jobs' },
        { label: 'ATS Resume Analyzer', href: '/ai/resume-analyzer' },
        { label: 'Mock Interview Coach', href: '/ai/interview-coach' }
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMessage('');

    // Simulate AI thinking and replying
    setTimeout(() => {
      let aiText = "I'm here to help! Could you specify a job category or tool you are trying to explore? I recommend trying our 'Resume Analyzer' or 'Interview Coach'.";
      let aiLinks: ChatMessage['links'] = [];

      const normalized = userText.toLowerCase();

      if (normalized.includes('react') || normalized.includes('frontend') || normalized.includes('javascript')) {
        const matching = jobs.filter(j => 
          j.title.toLowerCase().includes('react') || 
          j.title.toLowerCase().includes('frontend') ||
          j.skillsRequired.some(s => s.toLowerCase() === 'react')
        );
        if (matching.length > 0) {
          aiText = `I found ${matching.length} frontend/React positions matching your query! Here are the links:`;
          aiLinks = matching.map(m => ({ label: `${m.title} at YuktaCorp`, href: `/jobs/${m.id}` }));
        } else {
          aiText = "I couldn't find any direct React jobs in local listings, but you can search all active roles in the jobs directory.";
          aiLinks = [{ label: 'Jobs Directory', href: '/jobs' }];
        }
      } else if (normalized.includes('go') || normalized.includes('backend') || normalized.includes('python')) {
        const matching = jobs.filter(j => 
          j.title.toLowerCase().includes('go') || 
          j.title.toLowerCase().includes('backend') ||
          j.title.toLowerCase().includes('python') ||
          j.skillsRequired.some(s => ['go', 'python', 'postgresql'].includes(s.toLowerCase()))
        );
        if (matching.length > 0) {
          aiText = `I found ${matching.length} backend-focused positions. Take a look:`;
          aiLinks = matching.map(m => ({ label: `${m.title}`, href: `/jobs/${m.id}` }));
        } else {
          aiText = "Feel free to check our full job listings page for active backend developer openings.";
          aiLinks = [{ label: 'All Listings', href: '/jobs' }];
        }
      } else if (normalized.includes('resume') || normalized.includes('ats') || normalized.includes('score')) {
        aiText = "To optimize your resume and get an instant ATS compatibility score, check out our AI Resume Analyzer tool!";
        aiLinks = [
          { label: 'Resume Analyzer', href: '/ai/resume-analyzer' },
          { label: 'Resume Builder', href: '/resume-builder' }
        ];
      } else if (normalized.includes('interview') || normalized.includes('coach') || normalized.includes('practice')) {
        aiText = "Our AI Interview Coach simulates realistic coding and behavioral interview loops and provides dynamic scoring on answers.";
        aiLinks = [{ label: 'Open Interview Coach', href: '/ai/interview-coach' }];
      } else if (normalized.includes('pricing') || normalized.includes('plan') || normalized.includes('cost')) {
        aiText = "Employers can check our Growth and Enterprise pricing details to post priority listings and unlock talent search queues.";
        aiLinks = [{ label: 'Pricing Info', href: '/pricing' }];
      } else if (normalized.includes('hi') || normalized.includes('hello')) {
        aiText = "Hello! Hope your job hunt is going great. How can I guide you today? I can pull matching listings, open assessment tools, or draft resumes.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiText, links: aiLinks }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-90 sm:w-96 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col h-120 animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4.5 w-4.5 animate-pulse text-accent" />
              <div>
                <h3 className="text-xs font-extrabold tracking-wide uppercase">YuktaJobX AI Assistant</h3>
                <p className="text-[10px] text-white/80">Online & Ready</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 dark:bg-slate-950/20 text-xs">
            {messages.map((m, index) => (
              <div 
                key={index} 
                className={`flex space-x-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-secondary/15 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-3.5 w-3.5 text-secondary" />
                  </div>
                )}
                
                <div className={`max-w-[75%] p-3 rounded-2xl ${
                  m.sender === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700/60 rounded-tl-none'
                }`}>
                  <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                  
                  {m.links && m.links.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-1">
                      {m.links.map((link, lIdx) => (
                        <Link 
                          key={lIdx} 
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center text-[10px] font-bold text-primary dark:text-accent hover:underline"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="ml-0.5 h-2.5 w-2.5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {m.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <User className="h-3.5 w-3.5 text-primary" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Form Input */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex space-x-2">
            <input
              type="text"
              placeholder="Ask me something..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-primary dark:text-white"
            />
            <button 
              type="submit"
              className="p-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Button Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-xl hover:scale-105 transition-all shadow-primary/30 cursor-pointer animate-float"
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X className="h-5 sm:h-6 w-5 sm:w-6" /> : <MessageSquare className="h-5 sm:h-6 w-5 sm:w-6" />}
      </button>
    </div>
  );
};
