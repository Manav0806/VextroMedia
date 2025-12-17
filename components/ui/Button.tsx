import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'text';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold transition-all duration-300 ease-in-out tracking-wide uppercase";
  
  const variants = {
    primary: "bg-black text-white border border-black hover:bg-transparent hover:text-black hover:border-vextro-yellow hover:shadow-[4px_4px_0px_0px_rgba(255,222,89,1)]",
    outline: "bg-transparent text-black border border-gray-300 hover:border-black",
    text: "bg-transparent text-black hover:text-vextro-yellow p-0",
  };

  const widthClass = fullWidth ? "w-full" : "w-auto";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};