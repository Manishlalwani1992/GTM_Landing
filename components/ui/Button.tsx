import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  isLoading?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  href, 
  isLoading,
  className = '',
  disabled,
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-brand-400 hover:bg-brand-600 text-surface shadow-sm hover:shadow-brand-400/20",
    secondary: "border-2 border-brand-400 text-brand-400 hover:bg-brand-400 hover:text-surface",
    ghost: "text-brand-400 hover:bg-brand-400/10",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  const content = (
    <>
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </Link>
    );
  }

  return (
    <button 
      className={classes} 
      disabled={isLoading || disabled} 
      {...props}
    >
      {content}
    </button>
  );
}
