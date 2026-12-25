import React from 'react';

/**
 * RoyalPenIcon - Sculpted Royal Cobalt & 24K Gold Fountain Pen SVG.
 * The precision nib tip sits EXACTLY at (0, 0) in viewBox coordinates so
 * placing this element at any path coordinate lands the tip directly on the ink!
 */
export default function RoyalPenIcon({
  className = '',
  size = 180,
  angle = -38,
  mode = 'light',
  style = {}
}) {
  const isDark = mode === 'dark';
  const barrelDark = isDark ? '#0f1d5c' : '#102482';
  const barrelMid = isDark ? '#2f58e8' : '#2446cf';
  const barrelLight = isDark ? '#7aa0ff' : '#5f82f7';
  const goldLight = '#f6e1a4';
  const goldMid = '#cfa149';
  const goldDark = '#7c5818';

  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="-14 -165 180 180"
      fill="none"
      className={className}
      style={{
        overflow: 'visible',
        filter: isDark
          ? 'drop-shadow(12px 18px 18px rgba(0, 0, 0, 0.55))'
          : 'drop-shadow(10px 16px 14px rgba(18, 28, 72, 0.24))',
        transformOrigin: '0px 0px',
        transform: `rotate(${angle}deg)`,
        ...style
      }}
      aria-hidden="true"
    >
      <defs>
        {/* Royal Cobalt Lacquer Barrel Gradient */}
        <linearGradient id={`barrel-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={barrelDark} />
          <stop offset="28%" stopColor={barrelMid} />
          <stop offset="46%" stopColor={barrelLight} />
          <stop offset="68%" stopColor={barrelMid} />
          <stop offset="100%" stopColor="#091240" />
        </linearGradient>

        {/* Brushed 24K Gold Trim Gradient */}
        <linearGradient id={`gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={goldDark} />
          <stop offset="30%" stopColor={goldLight} />
          <stop offset="55%" stopColor={goldMid} />
          <stop offset="85%" stopColor="#a07428" />
          <stop offset="100%" stopColor="#5e400e" />
        </linearGradient>

        {/* Two-Tone Split Fountain Nib Gradient */}
        <linearGradient id={`nib-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b0b7c7" />
          <stop offset="35%" stopColor="#f5f7fb" />
          <stop offset="52%" stopColor={goldLight} />
          <stop offset="72%" stopColor="#cbd1de" />
          <stop offset="100%" stopColor="#72798a" />
        </linearGradient>

        {/* Glossy Lacquer Highlight */}
        <linearGradient id={`gloss-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Pen Oriented Vertically with Nib Tip at EXACTLY (0, 0) */}
      <g>
        {/* Tiny Glistening Wet Ink Bead at Tip */}
        <circle cx="0" cy="-1" r="1.8" fill={isDark ? '#7e9dff' : '#1d3bc4'} />

        {/* Split Gold/Rhodium Fountain Nib */}
        <path
          d="M 0 0 L -5.8 -14 L -8.6 -26 L -7 -32 L 7 -32 L 8.6 -26 L 5.8 -14 Z"
          fill={`url(#nib-${uid})`}
          stroke="#565e70"
          strokeWidth="0.6"
        />
        {/* Engraved Gold Border on Nib */}
        <path
          d="M 0 -4 L -5.5 -24 L 0 -29 L 5.5 -24 Z"
          fill="none"
          stroke={`url(#gold-${uid})`}
          strokeWidth="1.2"
          opacity="0.9"
        />
        {/* Nib Ink Slit & Breather Hole */}
        <line x1="0" y1="0" x2="0" y2="-16.5" stroke="#18223d" strokeWidth="0.9" />
        <circle cx="0" cy="-17.5" r="1.7" fill="#18223d" />

        {/* Grip Section */}
        <path
          d="M -7.3 -32 L -8.4 -50 L 8.4 -50 L 7.3 -32 Z"
          fill={`url(#barrel-${uid})`}
        />
        {/* Grip Gold Collar Ring */}
        <rect x="-8.7" y="-33.2" width="17.4" height="2.4" rx="1" fill={`url(#gold-${uid})`} />

        {/* Center Ornate Cap Band (24K Gold) */}
        <rect x="-9.6" y="-56" width="19.2" height="6.2" rx="1.4" fill={`url(#gold-${uid})`} />
        <line x1="-9.2" y1="-53" x2="9.2" y2="-53" stroke={goldDark} strokeWidth="0.6" opacity="0.6" />

        {/* Main Lacquered Royal Cobalt Barrel */}
        <path
          d="M -9.2 -56 L -8.2 -136 C -8.2 -143 8.2 -143 8.2 -136 L 9.2 -56 Z"
          fill={`url(#barrel-${uid})`}
        />

        {/* Specular Clearcoat Highlight Stripe */}
        <rect
          x="-4.2"
          y="-133"
          width="2.4"
          height="74"
          rx="1.2"
          fill={`url(#gloss-${uid})`}
        />

        {/* Engraved Secondary Gold Ring */}
        <rect x="-8.5" y="-128" width="17" height="2.6" rx="1" fill={`url(#gold-${uid})`} />

        {/* Iconic Curved Royal Gold Pocket Clip */}
        <path
          d="M 5.4 -134 L 10.6 -132 L 10.2 -86 C 10.2 -82 6.8 -82 6.8 -86 L 7.2 -128 L 5.4 -129 Z"
          fill={`url(#gold-${uid})`}
        />
        <circle cx="8.5" cy="-86.5" r="2.2" fill={goldLight} stroke={goldDark} strokeWidth="0.5" />

        {/* Royal Gold Crown Finial */}
        <path
          d="M -8 -136 C -7.5 -146 7.5 -146 8 -136 Z"
          fill={`url(#gold-${uid})`}
        />
        <circle cx="0" cy="-143.5" r="2.5" fill={isDark ? '#8ba8ff' : '#2446cf'} stroke={goldLight} strokeWidth="0.8" />
      </g>
    </svg>
  );
}
