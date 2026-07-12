import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success';
}

export function Badge({ className = '', variant = 'default', children, ...props }: BadgeProps) {
  let baseStyles = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  
  let variantStyles = {
    default: "border-transparent bg-violet-600/20 text-violet-300 border-violet-500/30",
    secondary: "border-transparent bg-slate-800 text-slate-300",
    destructive: "border-transparent bg-red-900/30 text-red-400 border-red-500/20",
    outline: "text-slate-300 border-slate-700",
    success: "border-transparent bg-emerald-950/40 text-emerald-400 border-emerald-500/20"
  };

  const finalClass = `${baseStyles} ${variantStyles[variant]} ${className}`;

  return (
    <div className={finalClass} {...props}>
      {children}
    </div>
  );
}
