import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Church, Heart, Book, LayoutDashboard, FileText, Menu, X, Home as HomeIcon, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  key?: React.Key;
}

const NavItem = ({ to, icon, label, active }: NavItemProps) => (
  <Link
    to={to}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
      active 
        ? "bg-blue-50 text-blue-700 font-medium" 
        : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
    )}
  >
    <div className={cn(
      "transition-colors",
      active ? "text-blue-700" : "text-slate-400 group-hover:text-blue-600"
    )}>
      {icon}
    </div>
    <span className="text-sm tracking-wide">{label}</span>
  </Link>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/', icon: <HomeIcon size={18} />, label: 'Home Page' },
    { to: '/bible', icon: <Book size={18} />, label: 'Bible & Lessons' },
    { to: '/hymnals', icon: <Heart size={18} />, label: 'Hymnal Library' },
    { to: '/documents', icon: <FileText size={18} />, label: 'Documents' },
    { to: '/members', icon: <Users size={18} />, label: 'Member Registry' },
    { to: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Church Dashboard' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-blue-900 tracking-tight">Adventist Portal</h1>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Great Hope-Kilungu</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.to}
            />
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-500 uppercase tracking-tighter shadow-inner">
              MB
            </div>
            <div>
              <p className="text-sm font-medium">Mutuku Brian</p>
              <p className="text-xs text-slate-400">Church Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Header - Mobile */}
      <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex flex-col">
          <span className="font-bold text-blue-900 tracking-tight">Adventist Portal</span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Great Hope-Kilungu</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed inset-0 z-40 md:hidden pt-16 bg-white flex flex-col p-6 overflow-y-auto"
          >
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl text-lg",
                    location.pathname === item.to ? "bg-blue-50 text-blue-700" : "text-slate-600"
                  )}
                >
                  <span className="text-slate-400">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-6 border-t border-slate-100 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-500 uppercase tracking-tighter">
                MB
              </div>
              <div>
                <p className="text-sm font-medium">Mutuku Brian</p>
                <p className="text-xs text-slate-400">Church Member</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative h-screen bg-slate-50">
        {/* Window Controls Bar */}
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-2 flex items-center justify-between hidden md:flex">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Portal System Ready</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 pr-4 border-r border-slate-100">
              <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors" title="Minimise">
                <div className="w-3 h-0.5 bg-current" />
              </button>
              <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors" title="Maximise">
                <div className="w-3 h-3 border-2 border-current rounded-xs" />
              </button>
              <button className="p-1 hover:bg-red-50 rounded text-slate-400 hover:text-red-500 transition-colors" title="Exit System">
                <X size={14} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
