import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading = false, 
  fullWidth = false,
  className = '',
  disabled,
  ...props 
}) => {
  // Removed rounded corners (rounded-none) for sharper luxury feel
  const baseStyles = "inline-flex items-center justify-center px-10 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none font-medium border";
  
  const variants = {
    // Solid White - Classic High End
    primary: "bg-white text-black border-white hover:bg-zinc-200 hover:border-zinc-200",
    // Solid Black
    secondary: "bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800",
    // Thin Outline
    outline: "bg-transparent border-zinc-700 text-white hover:border-white hover:bg-white/5",
    // Minimal Link
    ghost: "bg-transparent border-transparent text-zinc-400 hover:text-white px-0",
  };

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading && <Loader2 className="w-3 h-3 mr-2 animate-spin" />}
      {children}
    </button>
  );
};