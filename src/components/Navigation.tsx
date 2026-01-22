import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Menu, X, Zap, BookOpen, User, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  currentView?: 'home' | 'focus' | 'reader' | 'profile';
  onNavigate?: (view: 'home' | 'focus' | 'reader' | 'profile') => void;
}

export default function Navigation({ currentView = 'home', onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'focus' as const, label: 'Focus Engine', icon: Zap, color: 'cyan' },
    { id: 'reader' as const, label: 'Reader View', icon: BookOpen, color: 'purple' },
    { id: 'profile' as const, label: 'Profile', icon: User, color: 'default' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-40"
    >
      <div className="glass-card mx-3 mt-2 rounded-lg">
        <div className="flex items-center justify-between px-3 py-1.5">
          {/* Logo */}
          <button 
            onClick={() => onNavigate?.('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 rounded-lg gradient-neural flex items-center justify-center group-hover:scale-110 transition-transform">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-base gradient-text-neural">
              NeuroLearn
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate?.(item.id)}
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all duration-300 text-xs",
                  currentView === item.id
                    ? item.color === 'cyan'
                      ? 'bg-neural-cyan/20 text-neural-cyan'
                      : item.color === 'purple'
                      ? 'bg-neural-purple/20 text-neural-purple'
                      : 'bg-white/10 text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                )}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden px-6 pb-4 space-y-2"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate?.(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all",
                  currentView === item.id
                    ? item.color === 'cyan'
                      ? 'bg-neural-cyan/20 text-neural-cyan'
                      : item.color === 'purple'
                      ? 'bg-neural-purple/20 text-neural-purple'
                      : 'bg-white/10 text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
