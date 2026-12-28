import React from 'react';

export interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Original geometric vector logo for dot-react-comment-lib:
 * A slate-blue-grey rounded squircle with a root "dot" node,
 * L-shaped thread connector, and nested reply node.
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
        <linearGradient id={gradId} x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#243B53" />
          <stop offset="100%" stopColor="#486581" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="11" fill={`url(#${gradId})`} />
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="10.5"
        stroke="white"
        strokeOpacity="0.16"
      />
      {/* Root "dot" node + comment bar */}
      <circle cx="12.5" cy="13" r="3" fill="white" />
      <rect x="18" y="11.25" width="12.5" height="3.5" rx="1.75" fill="white" fillOpacity="0.92" />
      {/* L-shaped thread connector */}
      <path
        d="M12.5 17.5V25C12.5 26.3807 13.6193 27.5 15 27.5H18"
        stroke="#CBD5E1"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Nested reply node + bar */}
      <circle cx="20.75" cy="27.5" r="2.25" fill="#0F172A" stroke="white" strokeWidth="1.6" />
      <rect x="25" y="26" width="6" height="3" rx="1.5" fill="white" fillOpacity="0.82" />
    </svg>
  );
};
