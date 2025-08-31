// Moved outside component
const navigationItems = [
  { name: 'Dashboard', href: '/' },
  { name: 'Shops', href: '/shops' },
  { name: 'Marketplace', href: '/marketplace' }, 
  { name: 'Jobs', href: '/jobs' },
  { name: 'Analytics', href: '/analytics' },
  { name: 'Inbox', href: '/inbox' },
  { name: 'Knowledge Hub', href: '/knowledge-hub' }
];

import React from 'react';
import clsx from 'clsx';

interface AppLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  activePage: string;
}

export default React.memo(function AppLayout({ children, title, subtitle, icon, activePage }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-xl shadow-lg border-b border-white/20 dark:border-slate-700/50 min-h-16 h-16 w-full fixed top-0 left-0 right-0 z-50">
        <div className="grid grid-cols-[250px_1fr_250px] items-center h-16 min-h-16 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 min-h-10">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              {icon}
            </div>
            <div className="min-h-10 flex flex-col justify-center">
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent leading-tight">
                {title}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight">{subtitle}</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <nav className="hidden lg:flex items-center justify-center min-h-10">
            <div className="flex items-center space-x-2">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={clsx('px-3', 'py-2', 'text-sm', 'font-medium', 'rounded-lg', 'transition-all', 'duration-200', 'whitespace-nowrap', activePage === item.name.toLowerCase().replace(/\s+/g, '-') ? 'text-blue-700 dark:text-blue-300 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 shadow-md border border-blue-200/50 dark:border-blue-700/50' : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/60 dark:hover:bg-slate-700/50 hover:shadow-sm')}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center justify-end space-x-3 min-h-10">
            {/* Mobile Menu Button */}
            <button className="lg:hidden p-3 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-all duration-200 hover:bg-white/60 dark:hover:bg-slate-700/50 rounded-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            {/* Notifications */}
            <button className="p-3 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-all duration-200 relative hover:bg-white/60 dark:hover:bg-slate-700/50 rounded-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5V12H9l4 4.5L15 17zM4 2v6h16V2H4z" />
              </svg>
              <span className="absolute top-1 right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-lg"></span>
            </button>
            
            {/* User Profile */}
            <button className="flex items-center space-x-3 p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-all duration-200 hover:bg-white/60 dark:hover:bg-slate-700/50 rounded-xl">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="hidden sm:block text-sm font-medium">Admin</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu (hidden by default) */}
        <div className="lg:hidden border-t border-white/20 dark:border-slate-700/50 bg-white/60 dark:bg-slate-800/80 backdrop-blur-xl min-h-0">
          <div className="px-4 py-4 space-y-2 min-h-0 max-w-7xl mx-auto">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={clsx('block', 'w-full', 'text-left', 'px-4', 'py-3', 'text-sm', 'font-medium', 'rounded-xl', 'transition-all', 'duration-200', activePage === item.name.toLowerCase().replace(/\s+/g, '-') ? 'text-blue-700 dark:text-blue-300 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 shadow-md border border-blue-200/50 dark:border-blue-700/50' : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/60 dark:hover:bg-slate-700/50 hover:shadow-sm')}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-3 sm:p-4 lg:p-6 min-h-0 mt-16">
        {children}
      </main>
    </div>
  );
});
