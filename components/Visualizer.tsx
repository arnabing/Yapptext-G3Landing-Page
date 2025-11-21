import React from 'react';
import { cn } from '../utils';

interface VisualizerProps {
  isActive: boolean;
  className?: string;
}

const Visualizer: React.FC<VisualizerProps> = ({ isActive, className }) => {
  return (
    <div className={cn("flex items-center justify-center gap-1 h-12", className)}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={cn(
            "w-1.5 rounded-full transition-all duration-150 ease-in-out",
            isActive ? "animate-pulse bg-white" : "h-2 bg-white/50"
          )}
          style={{
            height: isActive ? `${Math.max(20, Math.random() * 100)}%` : '8px',
            opacity: isActive ? 1 : 0.5,
            animationDelay: `${i * 0.05}s`
          }}
        />
      ))}
    </div>
  );
};

export default Visualizer;