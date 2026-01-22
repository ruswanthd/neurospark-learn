import { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  Zap, Plus, Sparkles, Trophy, Flame, Check, 
  Clock, Target, ChevronDown, ChevronUp, Trash2,
  RotateCcw
} from 'lucide-react';
import GlassCard from './GlassCard';
import { cn } from '@/lib/utils';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  points: number;
}

export default function FocusEngine() {
  const [goal, setGoal] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [streak, setStreak] = useState(7);
  const [totalPoints, setTotalPoints] = useState(1250);
  const [showCompleted, setShowCompleted] = useState(false);

  const generateTasks = async () => {
    if (!goal.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generating tasks (will be replaced with Gemini API)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockTasks: Task[] = [
      { id: '1', text: 'Research and gather initial resources', completed: false, points: 50 },
      { id: '2', text: 'Create an outline with main sections', completed: false, points: 75 },
      { id: '3', text: 'Write the introduction paragraph', completed: false, points: 100 },
      { id: '4', text: 'Draft the first main section', completed: false, points: 100 },
      { id: '5', text: 'Add supporting evidence and citations', completed: false, points: 75 },
      { id: '6', text: 'Write the second main section', completed: false, points: 100 },
      { id: '7', text: 'Create transitions between sections', completed: false, points: 50 },
      { id: '8', text: 'Draft the conclusion', completed: false, points: 100 },
      { id: '9', text: 'Review and revise for clarity', completed: false, points: 75 },
      { id: '10', text: 'Check grammar and spelling', completed: false, points: 50 },
      { id: '11', text: 'Format according to guidelines', completed: false, points: 50 },
      { id: '12', text: 'Create bibliography/references', completed: false, points: 75 },
      { id: '13', text: 'Get peer feedback', completed: false, points: 100 },
      { id: '14', text: 'Make final revisions', completed: false, points: 75 },
      { id: '15', text: 'Final proofread and submit', completed: false, points: 125 },
    ];
    
    setTasks(mockTasks);
    setIsGenerating(false);
  };

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const newCompleted = !task.completed;
        if (newCompleted) {
          setTotalPoints(p => p + task.points);
          setStreak(s => s + 1);
        } else {
          setTotalPoints(p => p - task.points);
        }
        return { ...task, completed: newCompleted };
      }
      return task;
    }));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);
  const progress = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;

  return (
    <div className="max-w-4xl mx-auto p-6 pt-28">
      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        <GlassCard variant="cyan" className="text-center py-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Flame className="w-5 h-5 text-neural-warning" />
            <span className="text-2xl font-display font-bold text-neural-warning streak-glow rounded-lg px-2">
              {streak}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Day Streak</p>
        </GlassCard>

        <GlassCard variant="default" className="text-center py-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Trophy className="w-5 h-5 text-neural-cyan" />
            <span className="text-2xl font-display font-bold text-neural-cyan">
              {totalPoints.toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Total Points</p>
        </GlassCard>

        <GlassCard variant="default" className="text-center py-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Target className="w-5 h-5 text-neural-purple" />
            <span className="text-2xl font-display font-bold text-neural-purple">
              {completedTasks.length}/{tasks.length}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Tasks Done</p>
        </GlassCard>
      </motion.div>

      {/* Goal Input */}
      <GlassCard variant="cyan" className="mb-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-neural-cyan/20 flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6 text-neural-cyan" />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-semibold text-lg mb-1">
              ADHD Focus Engine
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Enter a big goal and let AI break it down into actionable steps
            </p>
            
            <div className="flex gap-3">
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Write a research paper on climate change"
                className="flex-1 bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none input-glow"
                onKeyDown={(e) => e.key === 'Enter' && generateTasks()}
              />
              <motion.button
                onClick={generateTasks}
                disabled={!goal.trim() || isGenerating}
                className={cn(
                  "btn-neon-cyan flex items-center gap-2",
                  (!goal.trim() || isGenerating) && "opacity-50 cursor-not-allowed"
                )}
                whileHover={goal.trim() && !isGenerating ? { scale: 1.05 } : {}}
                whileTap={goal.trim() && !isGenerating ? { scale: 0.95 } : {}}
              >
                {isGenerating ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Sparkles className="w-5 h-5" />
                    </motion.div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Break It Down
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Progress Bar */}
      {tasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Progress</span>
            <span className="text-sm font-bold text-neural-cyan">{Math.round(progress)}%</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full gradient-neural rounded-full"
            />
          </div>
        </motion.div>
      )}

      {/* Pending Tasks */}
      <AnimatePresence>
        {pendingTasks.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3 mb-6"
          >
            <Reorder.Group axis="y" values={pendingTasks} onReorder={(newOrder) => {
              setTasks([...newOrder, ...completedTasks]);
            }}>
              {pendingTasks.map((task, index) => (
                <Reorder.Item key={task.id} value={task}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    exit={{ opacity: 0, x: 20 }}
                    layout
                  >
                    <GlassCard
                      variant="default"
                      hover={false}
                      className="flex items-center gap-4 py-4 cursor-grab active:cursor-grabbing group"
                    >
                      <button
                        onClick={() => toggleTask(task.id)}
                        className="w-6 h-6 rounded-lg border-2 border-neural-cyan/50 flex items-center justify-center hover:border-neural-cyan hover:bg-neural-cyan/20 transition-all"
                      >
                        {task.completed && <Check className="w-4 h-4 text-neural-cyan" />}
                      </button>
                      
                      <span className="flex-1 text-foreground">{task.text}</span>
                      
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-neural-cyan">
                          +{task.points} pts
                        </span>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-destructive/20 transition-all"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </GlassCard>
                  </motion.div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div>
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-3"
          >
            {showCompleted ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span className="text-sm font-medium">
              Completed ({completedTasks.length})
            </span>
          </button>

          <AnimatePresence>
            {showCompleted && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-2 overflow-hidden"
              >
                {completedTasks.map((task) => (
                  <GlassCard
                    key={task.id}
                    variant="default"
                    hover={false}
                    className="flex items-center gap-4 py-3 opacity-60"
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="w-6 h-6 rounded-lg bg-neural-success flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 text-white" />
                    </button>
                    
                    <span className="flex-1 text-muted-foreground line-through">
                      {task.text}
                    </span>
                    
                    <span className="text-sm font-medium text-neural-success">
                      +{task.points} pts ✓
                    </span>
                  </GlassCard>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Empty State */}
      {tasks.length === 0 && !isGenerating && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
            <Zap className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display font-semibold text-lg mb-2">No tasks yet</h3>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto">
            Enter a goal above and let AI break it down into manageable, actionable steps
          </p>
        </motion.div>
      )}
    </div>
  );
}
