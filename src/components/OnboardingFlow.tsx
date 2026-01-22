import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap, BookOpen, Sparkles, ArrowRight, Check } from 'lucide-react';
import GlassCard from './GlassCard';
import { cn } from '@/lib/utils';

type ProfileType = 'adhd' | 'dyslexia' | 'both' | null;

interface OnboardingFlowProps {
  onComplete: (profile: ProfileType) => void;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [selectedProfile, setSelectedProfile] = useState<ProfileType>(null);
  const [name, setName] = useState('');

  const profiles = [
    {
      id: 'adhd' as const,
      title: 'ADHD Focus',
      description: 'Task breakdown, gamification, and focus-enhancing tools',
      icon: Zap,
      color: 'cyan',
      features: ['AI task breakdown', 'Streak rewards', 'Focus timers', 'Gamified progress'],
    },
    {
      id: 'dyslexia' as const,
      title: 'Dyslexia Support',
      description: 'Accessible reading, text-to-speech, and visual aids',
      icon: BookOpen,
      color: 'purple',
      features: ['OpenDyslexic font', 'Text-to-speech', 'Adjustable spacing', 'Content simplification'],
    },
    {
      id: 'both' as const,
      title: 'Combined Support',
      description: 'Full suite of ADHD and Dyslexia tools combined',
      icon: Brain,
      color: 'both',
      features: ['All ADHD features', 'All Dyslexia features', 'AI Tutor', 'Personalized experience'],
    },
  ];

  const handleContinue = () => {
    if (step === 0 && name.trim()) {
      setStep(1);
    } else if (step === 1 && selectedProfile) {
      setStep(2);
      setTimeout(() => {
        onComplete(selectedProfile);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-8 rounded-3xl gradient-neural flex items-center justify-center breathing"
              >
                <Brain className="w-12 h-12 text-white" />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                Welcome to{' '}
                <span className="gradient-text-neural">NeuroLearn</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                Your AI-powered learning companion, designed to adapt to how your brain works best.
              </p>

              <GlassCard variant="default" className="max-w-sm mx-auto mb-8">
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  What should we call you?
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    localStorage.setItem('neurolearn_temp_name', e.target.value);
                  }}
                  placeholder="Enter your name..."
                  className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none input-glow"
                  onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
                />
              </GlassCard>

              <motion.button
                onClick={handleContinue}
                disabled={!name.trim()}
                className={cn(
                  "btn-neon-cyan flex items-center gap-2 mx-auto",
                  !name.trim() && "opacity-50 cursor-not-allowed"
                )}
                whileHover={name.trim() ? { scale: 1.05 } : {}}
                whileTap={name.trim() ? { scale: 0.95 } : {}}
              >
                Let's Get Started
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-display font-bold mb-3">
                  Hi, {name}! 👋
                </h2>
                <p className="text-muted-foreground">
                  Choose your learning profile to personalize your experience
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {profiles.map((profile, index) => (
                  <motion.button
                    key={profile.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedProfile(profile.id)}
                    className={cn(
                      "text-left transition-all duration-300",
                      selectedProfile === profile.id && "scale-[1.02]"
                    )}
                  >
                    <GlassCard
                      variant={
                        profile.color === 'cyan'
                          ? 'cyan'
                          : profile.color === 'purple'
                          ? 'purple'
                          : selectedProfile === profile.id
                          ? 'cyan'
                          : 'default'
                      }
                      hover={false}
                      className={cn(
                        "h-full relative overflow-hidden",
                        selectedProfile === profile.id && "ring-2",
                        profile.color === 'cyan' && selectedProfile === profile.id && "ring-neural-cyan",
                        profile.color === 'purple' && selectedProfile === profile.id && "ring-neural-purple",
                        profile.color === 'both' && selectedProfile === profile.id && "ring-neural-cyan"
                      )}
                    >
                      {selectedProfile === profile.id && (
                        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-neural-success flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}

                      <div
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                          profile.color === 'cyan' && "bg-neural-cyan/20",
                          profile.color === 'purple' && "bg-neural-purple/20",
                          profile.color === 'both' && "gradient-neural"
                        )}
                      >
                        <profile.icon
                          className={cn(
                            "w-6 h-6",
                            profile.color === 'cyan' && "text-neural-cyan",
                            profile.color === 'purple' && "text-neural-purple",
                            profile.color === 'both' && "text-white"
                          )}
                        />
                      </div>

                      <h3 className="font-display font-semibold text-lg mb-2">
                        {profile.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {profile.description}
                      </p>

                      <ul className="space-y-2">
                        {profile.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-xs text-muted-foreground"
                          >
                            <Sparkles className="w-3 h-3 text-neural-cyan" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </motion.button>
                ))}
              </div>

              <div className="text-center">
                <motion.button
                  onClick={handleContinue}
                  disabled={!selectedProfile}
                  className={cn(
                    "btn-neon-cyan flex items-center gap-2 mx-auto",
                    !selectedProfile && "opacity-50 cursor-not-allowed"
                  )}
                  whileHover={selectedProfile ? { scale: 1.05 } : {}}
                  whileTap={selectedProfile ? { scale: 0.95 } : {}}
                >
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 mx-auto mb-8 rounded-full gradient-neural flex items-center justify-center"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>

              <h2 className="text-2xl font-display font-bold mb-3">
                Preparing your experience...
              </h2>
              <p className="text-muted-foreground">
                Setting up your personalized learning environment
              </p>

              <div className="mt-8 max-w-xs mx-auto">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5 }}
                    className="h-full gradient-neural"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
