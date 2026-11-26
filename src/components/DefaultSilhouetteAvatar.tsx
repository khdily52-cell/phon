import React from 'react';

interface DefaultSilhouetteAvatarProps {
  className?: string;
}

/**
 * Classic neutral grey human silhouette placeholder avatar
 * shown whenever a user has not uploaded a custom profile photo.
 */
export const DefaultSilhouetteAvatar: React.FC<DefaultSilhouetteAvatarProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`w-full h-full flex items-end justify-center overflow-hidden bg-[#E4E6EB] dark:bg-slate-700 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-[#9CA3AF] dark:text-slate-400"
        fill="currentColor"
        role="presentation"
      >
        {/* Head */}
        <circle cx="50" cy="36" r="18" />
        {/* Rounded shoulders */}
        <path d="M16 96c0-18.5 15.2-32 34-32s34 13.5 34 32v4H16v-4z" />
      </svg>
    </div>
  );
};

export default DefaultSilhouetteAvatar;
