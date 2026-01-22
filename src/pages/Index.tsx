import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import NeuralBackground from '@/components/NeuralBackground';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import OnboardingFlow from '@/components/OnboardingFlow';
import FocusEngine from '@/components/FocusEngine';
import AdaptiveReader from '@/components/AdaptiveReader';
import ProfileView from '@/components/ProfileView';
import AITutor from '@/components/AITutor';

type View = 'home' | 'focus' | 'reader' | 'profile';
type ProfileType = 'adhd' | 'dyslexia' | 'both' | null;
type AppState = 'landing' | 'onboarding' | 'app';

const Index = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [currentView, setCurrentView] = useState<View>('focus');
  const [profileType, setProfileType] = useState<ProfileType>(null);
  const [userName, setUserName] = useState('');

  // Check for existing session (simulated - will use real auth later)
  useEffect(() => {
    const savedProfile = localStorage.getItem('neurolearn_profile');
    const savedName = localStorage.getItem('neurolearn_name');
    if (savedProfile && savedName) {
      setProfileType(savedProfile as ProfileType);
      setUserName(savedName);
      setAppState('app');
    }
  }, []);

  const handleGetStarted = () => {
    setAppState('onboarding');
  };

  const handleOnboardingComplete = (profile: ProfileType) => {
    setProfileType(profile);
    // Get name from onboarding (stored in localStorage for now)
    const name = localStorage.getItem('neurolearn_temp_name') || 'Learner';
    setUserName(name);
    localStorage.setItem('neurolearn_profile', profile || '');
    localStorage.setItem('neurolearn_name', name);
    setAppState('app');
    // Set initial view based on profile
    if (profile === 'adhd') {
      setCurrentView('focus');
    } else if (profile === 'dyslexia') {
      setCurrentView('reader');
    } else {
      setCurrentView('focus');
    }
  };

  const handleNavigate = (view: View) => {
    if (view === 'home' && appState === 'app') {
      // Already logged in, go to focus engine
      setCurrentView('focus');
    } else {
      setCurrentView(view);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('neurolearn_profile');
    localStorage.removeItem('neurolearn_name');
    setProfileType(null);
    setUserName('');
    setAppState('landing');
  };

  // Save temp name during onboarding
  const handleNameChange = (name: string) => {
    localStorage.setItem('neurolearn_temp_name', name);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NeuralBackground />
      
      <AnimatePresence mode="wait">
        {appState === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HeroSection onGetStarted={handleGetStarted} />
          </motion.div>
        )}

        {appState === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <OnboardingFlow onComplete={handleOnboardingComplete} />
          </motion.div>
        )}

        {appState === 'app' && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Navigation currentView={currentView} onNavigate={handleNavigate} />
            
            <AnimatePresence mode="wait">
              {currentView === 'focus' && (
                <motion.div
                  key="focus"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <FocusEngine />
                </motion.div>
              )}
              
              {currentView === 'reader' && (
                <motion.div
                  key="reader"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <AdaptiveReader />
                </motion.div>
              )}
              
              {currentView === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <ProfileView 
                    userName={userName} 
                    profileType={profileType || 'both'}
                    onLogout={handleLogout}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* AI Tutor - Always visible in app */}
            <AITutor />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
