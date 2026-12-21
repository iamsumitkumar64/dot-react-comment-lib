import React from 'react';

export interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Custom vector logo for dot-react-comment-lib:
 * A rounded badge with an indigo-to-emerald gradient, representing
 * a parent comment node branching into a nested reply thread and "dot" marker.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 32, className = '' }) => {
  const gradId = 'dot-react-comment-lib-logo-grad';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0A544E" />
          <stop offset="100%" stopColor="#109675" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill={`url(#${gradId})`} />
      {/* Parent comment bubble */}
      <rect x="9" y="9" width="22" height="9" rx="3" fill="white" fillOpacity="0.96" />
      <circle cx="13.5" cy="13.5" r="1.75" fill="#0A544E" />
      <rect x="17.5" y="12.25" width="10" height="2.5" rx="1.25" fill="#0A544E" fillOpacity="0.72" />
      {/* Thread connector line */}
      <path
        d="M13.5 18V25.5C13.5 26.6046 14.3954 27.5 15.5 27.5H18"
        stroke="white"
        strokeOpacity="0.9"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Nested reply bubble */}
      <rect x="18" y="23" width="13" height="8.5" rx="3" fill="white" fillOpacity="0.92" />
      <circle cx="22" cy="27.25" r="1.5" fill="#10B981" />
      <rect x="25" y="26.25" width="4" height="2" rx="1" fill="#10B981" fillOpacity="0.75" />
    </svg>
  );
};
