import React from 'react';
import { AppBrandConfig } from '../types';
import { PiIconBadge } from './PiHomeScreenBrand';

interface BrandLogoProps {
  brand?: AppBrandConfig;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  brand,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  }[size];

  if (brand && brand.logoType === 'image' && brand.logoImageUrl) {
    return (
      <img
        src={brand.logoImageUrl}
        alt={brand.appName || 'π Angkor English'}
        className={`${sizeClasses} rounded-xl object-contain border border-slate-200 bg-white shadow-xs ${className}`}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  return <PiIconBadge size={size} className={className} />;
};
