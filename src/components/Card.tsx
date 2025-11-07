import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}
export function Card({
  children,
  className = '',
  onClick,
  hoverable = false
}: CardProps) {
  const hoverStyles = hoverable ? 'hover:shadow-lg hover:scale-[1.02] cursor-pointer' : '';
  return <div onClick={onClick} className={`bg-white rounded-xl shadow-md p-4 transition-all duration-200 ${hoverStyles} ${className}`}>
      {children}
    </div>;
}