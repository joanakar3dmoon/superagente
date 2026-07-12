import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', children, ...props }, ref) => {
    let baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95";
    
    let variantStyles = {
      default: "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/20",
      destructive: "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20",
      outline: "border border-slate-700 hover:bg-slate-800 text-slate-100",
      secondary: "bg-slate-800 hover:bg-slate-700 text-slate-100",
      ghost: "hover:bg-slate-800 text-slate-300 hover:text-slate-100",
      link: "text-violet-400 hover:underline underline-offset-4"
    };

    let sizeStyles = {
      default: "h-10 px-4 py-2 text-sm",
      sm: "h-8 rounded-md px-3 text-xs",
      lg: "h-12 rounded-md px-8 text-base",
      icon: "h-10 w-10"
    };

    const finalClass = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    return (
      <button
        ref={ref}
        className={finalClass}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
