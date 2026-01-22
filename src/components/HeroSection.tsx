import { motion } from 'framer-motion';
import { Brain, Zap, BookOpen, Sparkles, ArrowRight, ChevronDown } from 'lucide-react';
import GlassCard from './GlassCard';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  const features = [
    {
      icon: Zap,
      title: 'ADHD Focus Engine',
      description: 'AI-powered task breakdown with gamification and streak rewards',
      color: 'cyan',
    },
    {
      icon: BookOpen,
      title: 'Dyslexia Reader',
      description: 'Adaptive fonts, spacing, and text-to-speech for easier reading',
      color: 'purple',
    },
    {
      icon: Sparkles,
      title: 'AI Tutor',
      description: 'Your personal learning companion for guidance and support',
      color: 'both',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1 }}
            className="w-24 h-24 mx-auto mb-8 rounded-3xl gradient-neural flex items-center justify-center breathing"
          >
            <Brain className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6"
          >
            Learn the way{' '}
            <span className="gradient-text-neural">your brain</span>
            <br />
            was designed to
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            An AI-powered adaptive learning platform designed for neurodivergent minds. 
            ADHD focus tools, dyslexia-friendly reading, and personalized support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              onClick={onGetStarted}
              className="btn-neon-cyan flex items-center gap-2 text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            <button className="btn-glass flex items-center gap-2 px-8 py-4">
              Learn More
            </button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center text-muted-foreground"
            >
              <span className="text-sm mb-2">Explore Features</span>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="px-6 pb-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <GlassCard
                variant={feature.color === 'cyan' ? 'cyan' : feature.color === 'purple' ? 'purple' : 'default'}
                className="h-full text-center"
              >
                <div
                  className={`w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                    feature.color === 'cyan'
                      ? 'bg-neural-cyan/20'
                      : feature.color === 'purple'
                      ? 'bg-neural-purple/20'
                      : 'gradient-neural'
                  }`}
                >
                  <feature.icon
                    className={`w-7 h-7 ${
                      feature.color === 'cyan'
                        ? 'text-neural-cyan'
                        : feature.color === 'purple'
                        ? 'text-neural-purple'
                        : 'text-white'
                    }`}
                  />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Neural line decoration */}
      <div className="neural-line" />
    </div>
  );
}
