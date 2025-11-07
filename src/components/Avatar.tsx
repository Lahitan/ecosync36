import React from 'react';
import { UserIcon } from 'lucide-react';
interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  name?: string;
}
export function Avatar({
  src,
  alt,
  size = 'md',
  name
}: AvatarProps) {
  const sizeStyles = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg'
  };
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };
  if (src) {
    return <img src={src} alt={alt || 'Avatar'} className={`${sizeStyles[size]} rounded-full object-cover border-2 border-green-500`} />;
  }
  return <div className={`${sizeStyles[size]} rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold border-2 border-green-500`}>
      {name ? getInitials(name) : <UserIcon size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />}
    </div>;
}