import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
  return (
    <div className={`flex flex-col space-y-3 ${className}`}>
      <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 ml-1">{label}</label>
      <div className="relative group">
        <input
          className={`
            w-full bg-transparent border-b 
            ${error ? 'border-red-500' : 'border-zinc-800 group-hover:border-zinc-600'} 
            py-3 text-white placeholder-zinc-800
            focus:outline-none focus:border-white
            transition-all duration-500 font-light text-sm rounded-none
            ${icon ? 'pl-8' : ''}
          `}
          {...props}
        />
        {icon && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-600 group-hover:text-zinc-400 transition-colors">
            {icon}
          </div>
        )}
      </div>
      {error && <span className="text-[10px] text-red-500 ml-1 font-light tracking-wide">{error}</span>}
    </div>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col space-y-3 ${className}`}>
      <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 ml-1">{label}</label>
      <textarea
        className={`
          w-full bg-zinc-900/30 border 
          ${error ? 'border-red-500' : 'border-zinc-800 hover:border-zinc-600'} 
          p-4 text-white placeholder-zinc-800
          focus:outline-none focus:border-white
          transition-all duration-500 min-h-[120px] resize-none font-light text-sm rounded-none
        `}
        {...props}
      />
      {error && <span className="text-[10px] text-red-500 ml-1 font-light tracking-wide">{error}</span>}
    </div>
  );
};