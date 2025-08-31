import React from 'react';

interface SvgIconProps {
  path: string;
  className?: string;
}

export default function SvgIcon({ path, className = '' }: SvgIconProps) {
  return (
    <svg 
      className={className} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d={path} 
      />
    </svg>
  );
}
