import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Type, AlignJustify, Volume2, VolumeX, 
  Settings2, ChevronUp, ChevronDown, FileText,
  Link as LinkIcon, Upload, Sparkles, Play, Pause,
  ZoomIn, ZoomOut
} from 'lucide-react';
import GlassCard from './GlassCard';
import { cn } from '@/lib/utils';

export default function AdaptiveReader() {
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useDyslexicFont, setUseDyslexicFont] = useState(false);
  const [lineSpacing, setLineSpacing] = useState<'normal' | 'relaxed' | 'loose'>('normal');
  const [fontSize, setFontSize] = useState(18);
  const [isReading, setIsReading] = useState(false);
  const [showSettings, setShowSettings] = useState(true);

  // Sample content for demo
  const sampleContent = `The human brain is a remarkable organ, processing billions of bits of information every second. It consists of approximately 86 billion neurons, each connected to thousands of others, creating an intricate network of communication pathways.

Neurodiversity refers to the natural variation in human brain function and behavioral traits. This concept recognizes that neurological differences like ADHD and Dyslexia are normal variations of the human genome rather than deficits to be corrected.

Research has shown that individuals with ADHD often possess exceptional abilities in areas such as creative thinking, hyperfocus on topics of interest, and quick problem-solving under pressure. Similarly, many people with Dyslexia demonstrate strong spatial reasoning, pattern recognition, and out-of-the-box thinking.

Understanding and embracing neurodiversity can lead to more inclusive educational environments, workplaces, and communities. By providing appropriate accommodations and leveraging individual strengths, we can create systems that work for everyone's unique cognitive profile.`;

  const loadUrl = async () => {
    if (!url.trim()) return;
    setIsLoading(true);
    // Simulate loading (will be replaced with actual web scraping)
    await new Promise(resolve => setTimeout(resolve, 1500));
    setContent(sampleContent);
    setIsLoading(false);
  };

  const loadSample = () => {
    setContent(sampleContent);
  };

  const toggleReading = () => {
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.rate = 0.9;
      utterance.onend = () => setIsReading(false);
      window.speechSynthesis.speak(utterance);
      setIsReading(true);
    }
  };

  const getLineSpacingClass = () => {
    switch (lineSpacing) {
      case 'relaxed': return 'line-spacing-relaxed';
      case 'loose': return 'line-spacing-loose';
      default: return 'leading-relaxed';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 pt-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="w-12 h-12 rounded-xl bg-neural-purple/20 flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-neural-purple" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl">Adaptive Reader</h1>
          <p className="text-muted-foreground text-sm">
            Read content with dyslexia-friendly formatting
          </p>
        </div>
      </motion.div>

      {/* Content Input */}
      <GlassCard variant="purple" className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-muted-foreground" />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste a URL to extract content..."
              className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none input-glow"
            />
          </div>
          <motion.button
            onClick={loadUrl}
            disabled={!url.trim() || isLoading}
            className="btn-neon-purple flex items-center gap-2 text-sm py-2.5"
            whileHover={url.trim() && !isLoading ? { scale: 1.05 } : {}}
            whileTap={url.trim() && !isLoading ? { scale: 0.95 } : {}}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
            ) : (
              <Upload className="w-4 h-4" />
            )}
            Load
          </motion.button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Or:</span>
          <button
            onClick={loadSample}
            className="text-sm text-neural-purple hover:text-neural-purple/80 transition-colors"
          >
            Load sample content →
          </button>
        </div>
      </GlassCard>

      {/* Settings Panel */}
      <GlassCard variant="default" className="mb-6">
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-3">
            <Settings2 className="w-5 h-5 text-neural-purple" />
            <span className="font-medium">Reading Settings</span>
          </div>
          {showSettings ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-white/10">
                {/* Font Toggle */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-3">
                    <Type className="w-4 h-4 text-neural-purple" />
                    Font Style
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setUseDyslexicFont(false)}
                      className={cn(
                        "flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                        !useDyslexicFont
                          ? "bg-neural-purple/20 text-neural-purple border border-neural-purple/30"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      Standard
                    </button>
                    <button
                      onClick={() => setUseDyslexicFont(true)}
                      className={cn(
                        "flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                        useDyslexicFont
                          ? "bg-neural-purple/20 text-neural-purple border border-neural-purple/30"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      OpenDyslexic
                    </button>
                  </div>
                </div>

                {/* Line Spacing */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-3">
                    <AlignJustify className="w-4 h-4 text-neural-purple" />
                    Line Spacing
                  </label>
                  <div className="flex gap-2">
                    {(['normal', 'relaxed', 'loose'] as const).map((spacing) => (
                      <button
                        key={spacing}
                        onClick={() => setLineSpacing(spacing)}
                        className={cn(
                          "flex-1 px-3 py-2.5 rounded-xl text-sm font-medium capitalize transition-all",
                          lineSpacing === spacing
                            ? "bg-neural-purple/20 text-neural-purple border border-neural-purple/30"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {spacing}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium mb-3">
                    <ZoomIn className="w-4 h-4 text-neural-purple" />
                    Font Size: {fontSize}px
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setFontSize(s => Math.max(14, s - 2))}
                      className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <input
                      type="range"
                      min="14"
                      max="32"
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="flex-1 accent-neural-purple"
                    />
                    <button
                      onClick={() => setFontSize(s => Math.min(32, s + 2))}
                      className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Content Display */}
      {content ? (
        <GlassCard variant="purple" className="relative">
          {/* Text-to-Speech Control */}
          <div className="absolute top-4 right-4">
            <motion.button
              onClick={toggleReading}
              className={cn(
                "p-3 rounded-xl transition-all",
                isReading
                  ? "bg-neural-purple text-white"
                  : "bg-neural-purple/20 text-neural-purple hover:bg-neural-purple/30"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isReading ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5" />
              )}
            </motion.button>
          </div>

          <div
            className={cn(
              "pr-16",
              useDyslexicFont && "font-dyslexic",
              getLineSpacingClass()
            )}
            style={{ fontSize: `${fontSize}px` }}
          >
            {content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6 last:mb-0 text-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </GlassCard>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display font-semibold text-lg mb-2">No content loaded</h3>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto">
            Paste a URL above or load sample content to start reading with accessibility features
          </p>
        </motion.div>
      )}
    </div>
  );
}
