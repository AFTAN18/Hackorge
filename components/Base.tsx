import React, { ReactNode, useState, useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

// --- ANIMATED COUNTER ---
export const AnimatedCounter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 1500 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const startingValue = useRef(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    startingValue.current = displayValue;
    startTime.current = null;
    
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      
      const current = Math.floor(startingValue.current + (value - startingValue.current) * ease);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return <>{displayValue.toLocaleString()}</>;
};

// --- ANIMATED CARD ---
interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
  active?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', delay = 0, onClick, active = false }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      onClick={onClick}
      className={`
        glass-card rounded-xl p-6 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        hover:translate-y-[-4px] hover:shadow-[0_10px_40px_rgba(6,182,212,0.1)]
        border border-white/5
        ${active ? 'border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : 'hover:border-cyan-500/30'}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

// --- GLOW BUTTON ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
  icon?: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  icon,
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative px-6 py-3 rounded-lg font-mono font-medium text-sm tracking-wide transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-zinc-800 to-zinc-900 text-white shadow-lg border border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]",
    secondary: "bg-transparent border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-500",
    danger: "bg-red-500/10 border border-red-500/50 text-red-400 hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]",
    ghost: "bg-transparent text-zinc-400 hover:text-white hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      disabled={isLoading || props.disabled}
      {...props}
    >
      {/* Button Glow Effect */}
      {variant === 'primary' && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
      )}
      <span className="relative flex items-center gap-2 z-10">
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin text-cyan-400" /> : icon}
        {children}
      </span>
    </button>
  );
};

// --- PAGE TRANSITION WRAPPER ---
export const PageTransition: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="animate-slide-up w-full h-full">
    {children}
  </div>
);

// --- TYPING TEXT EFFECT ---
export const TypingText: React.FC<{ text: string; speed?: number; className?: string }> = ({ text, speed = 30, className = '' }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span className={className}>{displayedText}</span>;
};

// --- STATUS INDICATOR ---
export const StatusIndicator: React.FC<{ status: 'active' | 'inactive' | 'warning' | 'pending', label?: string }> = ({ status, label }) => {
  const colors = {
    active: 'bg-emerald-500 shadow-[0_0_10px_#10b981]',
    inactive: 'bg-zinc-600',
    warning: 'bg-amber-500 shadow-[0_0_10px_#f59e0b]',
    pending: 'bg-cyan-500 animate-pulse shadow-[0_0_10px_#22d3ee]',
  };

  return (
    <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${colors[status]}`}></span>
        {label && <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">{label}</span>}
    </div>
  );
};
