import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Zap, BookOpen, Brain, Settings, LogOut,
  Trophy, Flame, Target, Calendar, TrendingUp, 
  Check, ChevronRight
} from 'lucide-react';
import GlassCard from './GlassCard';
import { cn } from '@/lib/utils';

interface ProfileViewProps {
  userName?: string;
  profileType?: 'adhd' | 'dyslexia' | 'both';
  onLogout?: () => void;
}

export default function ProfileView({ 
  userName = 'Learner', 
  profileType = 'both',
  onLogout 
}: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'settings'>('stats');

  const stats = {
    totalPoints: 12500,
    currentStreak: 15,
    longestStreak: 23,
    tasksCompleted: 147,
    contentRead: 42,
    hoursLearned: 28,
  };

  const achievements = [
    { id: 1, name: 'Early Bird', description: 'Complete 5 tasks before 9am', earned: true, icon: '🌅' },
    { id: 2, name: 'Focus Master', description: 'Maintain a 7-day streak', earned: true, icon: '🎯' },
    { id: 3, name: 'Bookworm', description: 'Read 10 articles', earned: true, icon: '📚' },
    { id: 4, name: 'Speed Reader', description: 'Read 5 articles in one day', earned: false, icon: '⚡' },
    { id: 5, name: 'Task Crusher', description: 'Complete 100 tasks', earned: true, icon: '💪' },
    { id: 6, name: 'Night Owl', description: 'Complete tasks after midnight', earned: false, icon: '🦉' },
  ];

  const profileConfig = {
    adhd: { icon: Zap, color: 'cyan', label: 'ADHD Focus' },
    dyslexia: { icon: BookOpen, color: 'purple', label: 'Dyslexia Support' },
    both: { icon: Brain, color: 'both', label: 'Combined Support' },
  };

  const config = profileConfig[profileType];

  return (
    <div className="max-w-4xl mx-auto p-6 pt-16">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <GlassCard 
          variant={config.color === 'cyan' ? 'cyan' : config.color === 'purple' ? 'purple' : 'cyan'} 
          className="mb-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl gradient-neural flex items-center justify-center text-3xl font-display font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="font-display font-bold text-2xl mb-1">{userName}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <config.icon className={cn(
                  "w-4 h-4",
                  config.color === 'cyan' && "text-neural-cyan",
                  config.color === 'purple' && "text-neural-purple",
                  config.color === 'both' && "text-neural-cyan"
                )} />
                <span className="text-sm">{config.label}</span>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-3 rounded-xl bg-muted hover:bg-destructive/20 hover:text-destructive transition-all"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </GlassCard>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8"
      >
        <GlassCard variant="cyan" className="text-center py-4">
          <Trophy className="w-6 h-6 text-neural-cyan mx-auto mb-2" />
          <div className="text-2xl font-display font-bold text-neural-cyan">
            {stats.totalPoints.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground">Total Points</p>
        </GlassCard>

        <GlassCard variant="default" className="text-center py-4">
          <Flame className="w-6 h-6 text-neural-warning mx-auto mb-2" />
          <div className="text-2xl font-display font-bold text-neural-warning streak-glow rounded-lg inline-block px-2">
            {stats.currentStreak}
          </div>
          <p className="text-xs text-muted-foreground">Current Streak</p>
        </GlassCard>

        <GlassCard variant="default" className="text-center py-4">
          <Target className="w-6 h-6 text-neural-purple mx-auto mb-2" />
          <div className="text-2xl font-display font-bold text-neural-purple">
            {stats.tasksCompleted}
          </div>
          <p className="text-xs text-muted-foreground">Tasks Done</p>
        </GlassCard>

        <GlassCard variant="purple" className="text-center py-4">
          <BookOpen className="w-6 h-6 text-neural-purple mx-auto mb-2" />
          <div className="text-2xl font-display font-bold text-neural-purple">
            {stats.contentRead}
          </div>
          <p className="text-xs text-muted-foreground">Articles Read</p>
        </GlassCard>

        <GlassCard variant="default" className="text-center py-4">
          <Calendar className="w-6 h-6 text-neural-success mx-auto mb-2" />
          <div className="text-2xl font-display font-bold text-neural-success">
            {stats.longestStreak}
          </div>
          <p className="text-xs text-muted-foreground">Best Streak</p>
        </GlassCard>

        <GlassCard variant="default" className="text-center py-4">
          <TrendingUp className="w-6 h-6 text-neural-cyan mx-auto mb-2" />
          <div className="text-2xl font-display font-bold text-neural-cyan">
            {stats.hoursLearned}h
          </div>
          <p className="text-xs text-muted-foreground">Hours Learned</p>
        </GlassCard>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard variant="default">
          <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-neural-warning" />
            Achievements
          </h2>

          <div className="grid md:grid-cols-2 gap-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl transition-all",
                  achievement.earned 
                    ? "bg-neural-success/10 border border-neural-success/30" 
                    : "bg-muted/50 opacity-50"
                )}
              >
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{achievement.name}</div>
                  <div className="text-xs text-muted-foreground">{achievement.description}</div>
                </div>
                {achievement.earned && (
                  <Check className="w-5 h-5 text-neural-success" />
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
