'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  Send, 
  Sparkles, 
  CheckCircle,
  ArrowLeft 
} from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 text-left relative">
      {/* Neon glow blob */}
      <div className="bg-glow-blob top-10 right-1/4 w-80 h-80 bg-secondary/15 animate-float" />
      
      <div className="relative z-10 mb-10">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Home
        </Link>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Get in Touch with <span className="text-gradient">YuktaJobX</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-lg">
          Have questions about pricing, hiring processes, or the AI recruitment algorithms? Drop us a note or call us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10 items-start">
        
        {/* Left Side: Contact Information Cards */}
        <div className="md:col-span-5 space-y-4">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-6">
            
            {/* Phone */}
            <div className="flex items-start space-x-3.5 text-xs">
              <div className="w-9 h-9 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent flex items-center justify-center flex-shrink-0">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wide block">Call Us</span>
                <a href="tel:+917004863342" className="text-slate-800 dark:text-white font-extrabold text-sm hover:underline mt-0.5 block">
                  +91 7004863342
                </a>
                <p className="text-[10px] text-slate-500 mt-0.5">Mon - Sat, 9:00 AM - 6:00 PM IST</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-3.5 text-xs">
              <div className="w-9 h-9 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center flex-shrink-0">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wide block">Email Us</span>
                <a href="mailto:ayushk2375@gmail.com" className="text-slate-800 dark:text-white font-extrabold text-sm hover:underline mt-0.5 block">
                  ayushk2375@gmail.com
                </a>
                <p className="text-[10px] text-slate-500 mt-0.5">We respond within 12 business hours.</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-3.5 text-xs">
              <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center flex-shrink-0">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wide block">Visit Us</span>
                <p className="text-slate-850 dark:text-slate-100 font-extrabold text-sm mt-0.5 leading-normal">
                  Bettiah, Bihar, India
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">Corporate HQ & Development Center</p>
              </div>
            </div>

            {/* Socials / Instagram */}
            <div className="flex items-start space-x-3.5 text-xs pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center flex-shrink-0">
                <Globe className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wide block">Follow Us</span>
                <a 
                  href="https://instagram.com/king_ayushdev" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-slate-800 dark:text-white font-extrabold text-sm hover:underline mt-0.5 block"
                >
                  @king_ayushdev
                </a>
                <p className="text-[10px] text-slate-500 mt-0.5">Connect on Instagram for news.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Message Submission Form */}
        <div className="md:col-span-7">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Send Us a Direct Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-350 mb-1">Your Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-355 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-360 mb-1">Your Message</label>
                <textarea
                  placeholder="Tell us what you'd like to ask..."
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-primary dark:text-white"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-white py-3 font-bold hover:opacity-90 flex items-center justify-center space-x-1 cursor-pointer shadow-md shadow-primary/10 transition-opacity"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>

            {submitted && (
              <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-success text-[11px] font-bold rounded-xl flex items-center space-x-1.5 animate-in fade-in">
                <CheckCircle className="h-4.5 w-4.5" />
                <span>Thank you! Your inquiry was sent to Ayush.</span>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
