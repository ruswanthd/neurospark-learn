import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  variant?: 'default' | 'cyan' | 'purple';
  hover?: boolean;
  className?: string;
}

export default function GlassCard({ 
  children, 
  variant = 'default', 
  hover = true,
  className,
  ...props 
}: GlassCardProps) {
  const variants = {
    default: 'glass-card',
    cyan: 'glass-card-cyan',
    purple: 'glass-card-purple',
  };

  return (
    <motion.div
      className={cn(
        variants[variant],
        hover && 'transition-all duration-300 hover:scale-[1.02]',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
