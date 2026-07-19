'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Briefcase, 
  Sparkles, 
  Bell, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  User as UserIcon, 
  ShieldCheck, 
  Building, 
  FileText, 
  MessageSquare,
  Award,
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { 
    currentUser, 
    currentRole, 
    switchRole, 
    notifications, 
    markNotificationsAsRead, 
    logout 
  } = useApp();

  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState<boolean>(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState<boolean>(false);

  // Initialize theme from document element class
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isDark = document.documentElement.classList.contains('dark');
      setDarkMode(isDark);
    }
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const unreadNotifications = notifications.filter(n => !n.isRead);

  const handleRoleSwitch = (role: typeof currentRole) => {
    switchRole(role);
    setRoleDropdownOpen(false);
  };

  const navLinks = [
    { name: 'Find Jobs', href: '/jobs', icon: Briefcase },
    { name: 'Companies', href: '/companies', icon: Building },
    { name: 'Pricing', href: '/pricing', icon: Award },
  ];

  const aiTools = [
    { name: 'Resume Analyzer', href: '/ai/resume-analyzer' },
    { name: 'Interview Coach', href: '/ai/interview-coach' },
    { name: 'Career Advisor', href: '/ai/career-advisor' },
    { name: 'Cover Letter Builder', href: '/ai/cover-letter' },
    { name: 'AI Resume Builder', href: '/resume-builder' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md shadow-primary/20">
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                YuktaJobX
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                    active 
                      ? 'text-primary dark:text-accent font-semibold' 
                      : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.name}</span>
                </Link>
              );
            })}

            {/* AI Tools Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white cursor-pointer py-2">
                <Sparkles className="h-4 w-4 text-secondary" />
                <span>AI Suite</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              <div className="absolute top-full left-0 mt-1 w-52 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="p-2 space-y-1">
                  {aiTools.map((tool) => (
                    <Link
                      key={tool.name}
                      href={tool.href}
                      className="block rounded-lg px-3 py-2 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-white transition-colors"
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Dashboard Redirect */}
            {currentRole !== 'GUEST' && (
              <Link
                href={
                  currentRole === 'JOB_SEEKER' ? '/dashboard/seeker' :
                  currentRole === 'EMPLOYER' ? '/dashboard/employer' :
                  currentRole === 'RECRUITER' ? '/dashboard/recruiter' :
                  '/dashboard/admin'
                }
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white"
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Quick Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>Role: {currentRole}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-50">
                  <div className="p-1 space-y-0.5">
                    {(['GUEST', 'JOB_SEEKER', 'EMPLOYER', 'RECRUITER', 'ADMIN'] as const).map((role) => (
                      <button
                        key={role}
                        onClick={() => handleRoleSwitch(role)}
                        className={`w-full text-left rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                          currentRole === role 
                            ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent' 
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-slate-700" />}
            </button>

            {/* Notifications */}
            {currentRole !== 'GUEST' && (
              <div className="relative">
                <button
                  onClick={() => {
                    setNotifDropdownOpen(!notifDropdownOpen);
                    if (!notifDropdownOpen) markNotificationsAsRead();
                  }}
                  className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
                >
                  <Bell className="h-5 w-5" />
                  {unreadNotifications.length > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                      {unreadNotifications.length}
                    </span>
                  )}
                </button>
                {notifDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-50">
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</span>
                      <button 
                        onClick={() => markNotificationsAsRead()}
                        className="text-[10px] font-bold text-primary dark:text-accent hover:underline"
                      >
                        Mark read
                      </button>
                    </div>
                    <div className="max-h-64 overflow-y-auto p-2 space-y-1">
                      {notifications.length === 0 ? (
                        <div className="text-center py-6 text-xs text-slate-400">No notifications.</div>
                      ) : (
                        notifications.map((n) => (
                          <div 
                            key={n.id} 
                            className={`p-2.5 rounded-lg text-left text-xs transition-colors ${
                              n.isRead ? 'bg-transparent text-slate-500' : 'bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-l-2 border-primary'
                            }`}
                          >
                            <div className="font-semibold text-slate-900 dark:text-white">{n.title}</div>
                            <div className="mt-0.5 leading-relaxed">{n.content}</div>
                            <div className="mt-1 text-[10px] text-slate-400">{new Date(n.createdAt).toLocaleDateString()}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Profile / Sign In */}
            {currentUser ? (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 border border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <UserIcon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                </div>
                <button
                  onClick={logout}
                  className="text-xs font-semibold text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/dashboard"
                className="rounded-lg bg-primary hover:bg-primary-dark text-white px-4 py-2 text-xs font-semibold shadow-md shadow-primary/20 transition-all"
              >
                Sign In
              </Link>
            )}

          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={toggleDarkMode}
              className="p-1 rounded-lg text-slate-500 dark:text-slate-400"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-slate-200/50 dark:border-slate-800/50 p-4 space-y-3">
          <div className="space-y-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-2 space-y-1">
            <span className="block px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Suite</span>
            {aiTools.map((tool) => (
              <Link
                key={tool.name}
                href={tool.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                {tool.name}
              </Link>
            ))}
          </div>

          {/* Switch Role widget */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-2">
            <span className="block px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Switch Tester Role</span>
            <div className="flex flex-wrap gap-1.5 px-3">
              {(['GUEST', 'JOB_SEEKER', 'EMPLOYER', 'RECRUITER', 'ADMIN'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    handleRoleSwitch(role);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-2 py-1 rounded text-[10px] font-bold ${
                    currentRole === role 
                      ? 'bg-primary text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
