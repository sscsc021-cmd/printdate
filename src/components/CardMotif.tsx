import { useId } from 'react';
import type { MotifType } from '../data/calendarData';

interface CardMotifProps {
  type: MotifType;
  color: string;
  size?: number | string;
  className?: string;
}

export function CardMotif({ type, color, size = 28, className = '' }: CardMotifProps) {
  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  if (type === 'none') return null;

  switch (type) {
    /* --- Core Nature & Day Motifs --- */
    case 'sun':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-sun-core`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
            <linearGradient id={`${id}-sun-ray`} x1="0" y1="0" x2="0" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <path
            d="M18 2.2l2.1 4.1 4.5-1.1-.1 4.6 4.1 2-2.8 3.6 2.8 3.6-4.1 2 .1 4.6-4.5-1.1L18 33.8l-2.1-4.1-4.5 1.1.1-4.6-4.1-2 2.8-3.6-2.8-3.6 4.1-2-.1-4.6 4.5 1.1L18 2.2Z"
            fill={`url(#${id}-sun-ray)`}
            stroke="#C2410C"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="9.2" fill={`url(#${id}-sun-core)`} stroke="#C2410C" strokeWidth="1.1" />
          <ellipse cx="14.5" cy="13.5" rx="3.2" ry="1.6" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-22 14.5 13.5)" />
          <circle cx="14.8" cy="17.6" r="1.25" fill="#7C2D12" />
          <circle cx="21.2" cy="17.6" r="1.25" fill="#7C2D12" />
          <circle cx="15.2" cy="17.1" r="0.45" fill="#FFFFFF" />
          <circle cx="21.6" cy="17.1" r="0.45" fill="#FFFFFF" />
          <ellipse cx="12.6" cy="19.9" rx="1.6" ry="0.95" fill="#FB7185" fillOpacity="0.7" />
          <ellipse cx="23.4" cy="19.9" rx="1.6" ry="0.95" fill="#FB7185" fillOpacity="0.7" />
          <path d="M15.6 20.6c.7.9 1.5 1.3 2.4 1.3s1.7-.4 2.4-1.3" stroke="#7C2D12" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );

    case 'moon':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-mn-sky`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#4338CA" />
              <stop offset="65%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
            <linearGradient id={`${id}-mn-body`} x1="10" y1="8" x2="26" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="60%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="15.2" fill={`url(#${id}-mn-sky)`} stroke="#312E81" strokeWidth="1.2" />
          <path
            d="M25.6 21.8A10 10 0 0 1 13.8 9.2a10.4 10.4 0 1 0 11.8 12.6Z"
            fill={`url(#${id}-mn-body)`}
            stroke="#B45309"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
          <circle cx="13.2" cy="19.5" r="1.4" fill="#D97706" fillOpacity="0.35" />
          <circle cx="16.5" cy="23.4" r="1.1" fill="#D97706" fillOpacity="0.3" />
          <path d="M23.5 9.8l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9.9-2.2Z" fill="#FEF08A" />
          <circle cx="27.2" cy="16.8" r="0.9" fill="#FFFFFF" />
          <circle cx="10.2" cy="10.2" r="0.8" fill="#BAE6FD" />
        </svg>
      );

    case 'waxing':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-wx-bg`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="70%" stopColor="#075985" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </radialGradient>
            <linearGradient id={`${id}-wx-moon`} x1="18" y1="7" x2="29" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="100%" stopColor="#FACC15" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="15.2" fill={`url(#${id}-wx-bg)`} stroke="#0369A1" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="9.6" fill="#0F172A" fillOpacity="0.52" stroke="#7DD3FC" strokeWidth="0.9" />
          <path d="M18 8.4A9.6 9.6 0 0 1 18 27.6a6.4 6.4 0 0 0 0-19.2Z" fill={`url(#${id}-wx-moon)`} stroke="#CA8A04" strokeWidth="0.85" />
          <path d="M10.8 11.4l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z" fill="#FEF08A" />
          <path d="M27.8 9.2l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5.5-1.1Z" fill="#FFFFFF" />
        </svg>
      );

    case 'waning':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-wn-bg`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="70%" stopColor="#312E81" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </radialGradient>
            <linearGradient id={`${id}-wn-moon`} x1="8" y1="7" x2="18" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0E7FF" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="15.2" fill={`url(#${id}-wn-bg)`} stroke="#4338CA" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="9.6" fill="#0F172A" fillOpacity="0.6" stroke="#A5B4FC" strokeWidth="0.9" />
          <path d="M18 8.4A9.6 9.6 0 0 0 18 27.6a6.4 6.4 0 0 1 0-19.2Z" fill={`url(#${id}-wn-moon)`} stroke="#B45309" strokeWidth="0.85" />
          <circle cx="25.2" cy="12.5" r="1.1" fill="#FEF08A" />
          <circle cx="23.4" cy="23.2" r="0.85" fill="#E0E7FF" />
        </svg>
      );

    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-st-fill`} x1="18" y1="3" x2="18" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="52%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path
            d="M18 3.6l4.1 8.4 9.2 1.3-6.7 6.5 1.6 9.2L18 24.6 9.8 29l1.6-9.2-6.7-6.5 9.2-1.3L18 3.6Z"
            fill={`url(#${id}-st-fill)`}
            stroke="#B45309"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M18 6.4l2.4 5.2-5.4 1.2 3-6.4Z" fill="#FFFFFF" fillOpacity="0.4" />
          <circle cx="15" cy="17.5" r="1.25" fill="#78350F" />
          <circle cx="21" cy="17.5" r="1.25" fill="#78350F" />
          <circle cx="15.4" cy="17" r="0.45" fill="#FFFFFF" />
          <circle cx="21.4" cy="17" r="0.45" fill="#FFFFFF" />
          <ellipse cx="13" cy="19.8" rx="1.4" ry="0.85" fill="#FB7185" fillOpacity="0.65" />
          <ellipse cx="23" cy="19.8" rx="1.4" ry="0.85" fill="#FB7185" fillOpacity="0.65" />
          <path d="M16 20.6c.6.8 1.3 1.1 2 1.1s1.4-.3 2-1.1" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'cloud':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-cl-fill`} x1="18" y1="9" x2="18" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
          </defs>
          <path
            d="M9.5 26.5h17.2a5.4 5.4 0 0 0 .8-10.74A7.6 7.6 0 0 0 13 13.6a5.8 5.8 0 0 0-3.5 12.9Z"
            fill={`url(#${id}-cl-fill)`}
            stroke="#0284C7"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <ellipse cx="15" cy="13.8" rx="2.6" ry="1.3" fill="#FFFFFF" fillOpacity="0.85" transform="rotate(-18 15 13.8)" />
          <circle cx="15" cy="19.8" r="1.2" fill="#0C4A6E" />
          <circle cx="21.4" cy="19.8" r="1.2" fill="#0C4A6E" />
          <ellipse cx="12.6" cy="22" rx="1.5" ry="0.9" fill="#FDA4AF" fillOpacity="0.85" />
          <ellipse cx="23.8" cy="22" rx="1.5" ry="0.9" fill="#FDA4AF" fillOpacity="0.85" />
          <path d="M16 22.3c.7.9 1.5 1.2 2.2 1.2s1.5-.3 2.2-1.2" stroke="#0C4A6E" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'flower':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-fl-p`} cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FCE7F3" />
              <stop offset="55%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#BE185D" />
            </radialGradient>
            <radialGradient id={`${id}-fl-c`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
          </defs>
          <path d="M18 24v9M18 29c-4-1.5-6.5-4.5-6.8-4.5 2.5-.6 4.8.2 6.8 2.1M18 28c4-1.5 6.5-4.5 6.8-4.5-2.5-.6-4.8.2-6.8 2.1" stroke="#15803D" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="9.2" r="5" fill={`url(#${id}-fl-p)`} stroke="#9D174D" strokeWidth="1.1" />
          <circle cx="25.5" cy="14.5" r="5" fill={`url(#${id}-fl-p)`} stroke="#9D174D" strokeWidth="1.1" />
          <circle cx="22.8" cy="23.1" r="5" fill={`url(#${id}-fl-p)`} stroke="#9D174D" strokeWidth="1.1" />
          <circle cx="13.2" cy="23.1" r="5" fill={`url(#${id}-fl-p)`} stroke="#9D174D" strokeWidth="1.1" />
          <circle cx="10.5" cy="14.5" r="5" fill={`url(#${id}-fl-p)`} stroke="#9D174D" strokeWidth="1.1" />
          <circle cx="18" cy="16.8" r="4.8" fill={`url(#${id}-fl-c)`} stroke="#B45309" strokeWidth="1.1" />
          <ellipse cx="16.4" cy="15.1" rx="1.4" ry="0.8" fill="#FFFFFF" fillOpacity="0.6" transform="rotate(-25 16.4 15.1)" />
        </svg>
      );

    case 'lotus':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-lt-pet`} x1="18" y1="6" x2="18" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDF2F8" />
              <stop offset="48%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#DB2777" />
            </linearGradient>
            <linearGradient id={`${id}-lt-leaf`} x1="4" y1="22" x2="32" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <path d="M4.5 25.8c4.5 3.8 22.5 3.8 27 0-2.5-2.6-7.5-3.4-13.5-3.4s-11 .8-13.5 3.4Z" fill={`url(#${id}-lt-leaf)`} stroke="#166534" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M12.5 24.4c-5.2.3-8.6-3.8-9.1-9.2 4.4.8 7.5 3.8 9.1 9.2Z" fill={`url(#${id}-lt-pet)`} stroke="#9D174D" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M23.5 24.4c5.2.3 8.6-3.8 9.1-9.2-4.4.8-7.5 3.8-9.1 9.2Z" fill={`url(#${id}-lt-pet)`} stroke="#9D174D" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M14.2 24.2c-3.8-2.4-5.4-7.8-4.5-13.4 4.2 1.8 6.3 6.2 6.3 13.4Z" fill={`url(#${id}-lt-pet)`} stroke="#9D174D" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M21.8 24.2c3.8-2.4 5.4-7.8 4.5-13.4-4.2 1.8-6.3 6.2-6.3 13.4Z" fill={`url(#${id}-lt-pet)`} stroke="#9D174D" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M18 5.2c3.6 4.4 5.2 9.4 5.2 14.2 0 3.2-2.2 5.4-5.2 5.4s-5.2-2.2-5.2-5.4c0-4.8 1.6-9.8 5.2-14.2Z" fill={`url(#${id}-lt-pet)`} stroke="#9D174D" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M18 7.6c1.6 2.8 2.4 6 2.4 9.5 0 2-1.1 3.6-2.4 3.6s-2.4-1.6-2.4-3.6c0-3.5.8-6.7 2.4-9.5Z" fill="#FDE047" fillOpacity="0.45" />
        </svg>
      );

    case 'leaf':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-lf-fill`} x1="8" y1="27" x2="29" y2="7" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#15803D" />
              <stop offset="52%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#BEF264" />
            </linearGradient>
          </defs>
          <path
            d="M28.5 7.5C16.2 7.5 7.2 13.8 7.2 25.4c0 1.4.2 2.6.6 3.8 1.2.4 2.4.6 3.8.6 11.6 0 17.9-9 16.9-22.3Z"
            fill={`url(#${id}-lf-fill)`}
            stroke="#166534"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M6 30.8L23.5 13.2" stroke="#14532D" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M14.5 22.3h5.2M17.5 19.2v-5.2M11.6 25.2h4.2" stroke="#DCFCE7" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'rain':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-rn-cl`} x1="18" y1="5" x2="18" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>
          <path
            d="M9.5 20.5h17.2a4.6 4.6 0 0 0 .6-9.15 6.8 6.8 0 0 0-13.2-1.8 5 5 0 0 0-4.6 10.95Z"
            fill={`url(#${id}-rn-cl)`}
            stroke="#334155"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M11.5 23.8c-1.5 2.4-2.5 4.2-2.5 5.4a2.5 2.5 0 0 0 5 0c0-1.2-1-3-2.5-5.4Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1" />
          <path d="M18.2 25.2c-1.5 2.4-2.5 4.2-2.5 5.4a2.5 2.5 0 0 0 5 0c0-1.2-1-3-2.5-5.4Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1" />
          <path d="M24.8 23.8c-1.5 2.4-2.5 4.2-2.5 5.4a2.5 2.5 0 0 0 5 0c0-1.2-1-3-2.5-5.4Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1" />
        </svg>
      );

    case 'wind':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 13.5h18.5a3.6 3.6 0 1 0-3.6-3.6" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M4.5 18.5h23.5a3.4 3.4 0 1 1-3.4 3.4" stroke="#0EA5E9" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M4.5 23.8h12.5" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M29.8 8.5c-3 0-5.2 1.8-5.2 4.6 3 0 5.2-1.8 5.2-4.6Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1" />
          <path d="M19.8 27.6c-2.6 0-4.4 1.5-4.4 3.8 2.6 0 4.4-1.5 4.4-3.8Z" fill="#86EFAC" stroke="#15803D" strokeWidth="0.9" />
        </svg>
      );

    case 'spark':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-sp-g`} x1="18" y1="3" x2="18" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path d="M18 3.5l3.6 10.9L32.5 18l-10.9 3.6L18 32.5l-3.6-10.9L3.5 18l10.9-3.6L18 3.5Z" fill={`url(#${id}-sp-g)`} stroke="#4338CA" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="18" cy="18" r="2.8" fill="#FFFFFF" fillOpacity="0.85" />
          <circle cx="28" cy="9" r="2.2" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        </svg>
      );

    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="4.8" y="7.5" width="26.4" height="23.5" rx="4.2" fill="#FFFFFF" stroke="#334155" strokeWidth="1.4" />
          <path d="M4.8 11.7A4.2 4.2 0 0 1 9 7.5h18a4.2 4.2 0 0 1 4.2 4.2V14H4.8v-2.3Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />
          <rect x="10.2" y="4.2" width="3.2" height="6.2" rx="1.6" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <rect x="22.6" y="4.2" width="3.2" height="6.2" rx="1.6" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <rect x="8.8" y="17.2" width="4.4" height="4" rx="1" fill="#38BDF8" />
          <rect x="15.8" y="17.2" width="4.4" height="4" rx="1" fill="#FBBF24" />
          <rect x="22.8" y="17.2" width="4.4" height="4" rx="1" fill="#34D399" />
          <rect x="8.8" y="23.4" width="4.4" height="4" rx="1" fill="#A78BFA" />
          <rect x="15.8" y="23.4" width="4.4" height="4" rx="1" fill="#FB7185" />
          <rect x="22.8" y="23.4" width="4.4" height="4" rx="1" fill="#94A3B8" />
        </svg>
      );

    case 'globe':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-gl-oc`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="48%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </radialGradient>
          </defs>
          <circle cx="18" cy="18" r="14.2" fill={`url(#${id}-gl-oc)`} stroke="#1E3A8A" strokeWidth="1.3" />
          <path d="M9.6 10.5c2.2-1 4.2-.2 5.4 1.6 1 1.6.4 3.4-1.4 4.2-1.8.8-2.2 2.4-1 3.8 1.2 1.4.4 3.6-1.8 4.2-2.6-2.2-4.6-6.2-4.2-10.2.4-1.4 1.4-2.8 3-3.6Z" fill="#4ADE80" stroke="#15803D" strokeWidth="0.9" />
          <path d="M21 8.2c3 .4 6.2 2.4 7.8 5.2-1.8.8-3.8 1-4.8 2.4-.8 1.2.4 2.4 1.8 3 1.2.6 1.6 2.2 1 4-1.2 3-4.2 5.4-7.4 6 .4-2.6 1.6-4.8 1-6.8-.6-1.8-3-2.6-3-4.8 0-2.6 2.4-4 3.2-5.8.4-1.2.4-2.2.4-3.2Z" fill="#22C55E" stroke="#15803D" strokeWidth="0.9" />
          <ellipse cx="13" cy="11.2" rx="4.2" ry="1.8" fill="#FFFFFF" fillOpacity="0.32" transform="rotate(-28 13 11.2)" />
        </svg>
      );

    case 'lunar-badge':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-lb-bg`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="65%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </radialGradient>
          </defs>
          <circle cx="18" cy="18" r="14.6" fill={`url(#${id}-lb-bg)`} stroke="#1E40AF" strokeWidth="1.2" />
          <path d="M24.2 21.4A8.6 8.6 0 0 1 14.4 10.6a9.1 9.1 0 1 0 9.8 10.8Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="0.9" strokeLinejoin="round" />
          <path d="M22.8 10.2l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9Z" fill="#FFFFFF" />
          <circle cx="26.5" cy="17.2" r="0.9" fill="#FEF08A" />
        </svg>
      );

    case 'solar-badge':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-sb-bg`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="68%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
          </defs>
          <circle cx="18" cy="18" r="14.6" fill={`url(#${id}-sb-bg)`} stroke="#9A3412" strokeWidth="1.2" />
          <path d="M18 7.5v3M18 25.5v3M7.5 18h3M25.5 18h3M10.6 10.6l2.1 2.1M23.3 23.3l2.1 2.1M10.6 25.4l2.1-2.1M23.3 12.7l2.1-2.1" stroke="#FEF08A" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="18" cy="18" r="5.8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
        </svg>
      );

    case 'sak':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-sk-g`} x1="18" y1="3" x2="18" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="52%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <radialGradient id={`${id}-sk-jewel`} cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="60%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </radialGradient>
          </defs>
          <path
            d="M18 3l3.6 5.4 6.4-.8-.6 6.4 5.4 3.6-5.4 3.6.6 6.4-6.4-.8L18 33l-3.6-5.4-6.4.8.6-6.4L3.2 18l5.4-3.6-.6-6.4 6.4.8L18 3Z"
            fill={`url(#${id}-sk-g)`}
            stroke="#92400E"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="8.2" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.1" />
          <circle cx="18" cy="18" r="5.1" fill={`url(#${id}-sk-jewel)`} stroke="#064E3B" strokeWidth="1" />
          <ellipse cx="16.2" cy="16.2" rx="1.5" ry="0.9" fill="#FFFFFF" fillOpacity="0.65" transform="rotate(-28 16.2 16.2)" />
        </svg>
      );

    /* --- All 12 Full-Color Cute Khmer Zodiac Animals --- */
    case 'zodiac-rat':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="9.6" cy="10.8" r="5.4" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
          <circle cx="26.4" cy="10.8" r="5.4" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
          <circle cx="9.6" cy="10.8" r="3" fill="#FDA4AF" />
          <circle cx="26.4" cy="10.8" r="3" fill="#FDA4AF" />
          <ellipse cx="18" cy="20.4" rx="10.2" ry="9.4" fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
          <ellipse cx="18" cy="23.2" rx="5.8" ry="4.4" fill="#F1F5F9" />
          <circle cx="14.2" cy="18.2" r="1.45" fill="#1E293B" />
          <circle cx="21.8" cy="18.2" r="1.45" fill="#1E293B" />
          <circle cx="14.6" cy="17.7" r="0.5" fill="#FFFFFF" />
          <circle cx="22.2" cy="17.7" r="0.5" fill="#FFFFFF" />
          <ellipse cx="12.2" cy="21" rx="1.8" ry="1" fill="#FB7185" fillOpacity="0.6" />
          <ellipse cx="23.8" cy="21" rx="1.8" ry="1" fill="#FB7185" fillOpacity="0.6" />
          <ellipse cx="18" cy="21.8" rx="2.2" ry="1.6" fill="#FB7185" stroke="#BE123C" strokeWidth="0.9" />
          <path d="M5.2 21.6h4.8M5.8 24l4.4-1M26 21.6h4.8M25.8 23l4.4 1" stroke="#475569" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );

    case 'zodiac-ox':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M9.6 12.2C5.2 9.4 6 4.4 9.8 6.4c.5 1.8.8 3.6.8 5.8ZM26.4 12.2c4.4-2.8 3.6-7.8-.2-5.8-.5 1.8-.8 3.6-.8 5.8Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
          <ellipse cx="7.4" cy="15.8" rx="3.2" ry="1.9" transform="rotate(-18 7.4 15.8)" fill="#B45309" stroke="#78350F" strokeWidth="1.1" />
          <ellipse cx="28.6" cy="15.8" rx="3.2" ry="1.9" transform="rotate(18 28.6 15.8)" fill="#B45309" stroke="#78350F" strokeWidth="1.1" />
          <rect x="8.2" y="10.8" width="19.6" height="19.2" rx="8.4" fill="#D97706" stroke="#78350F" strokeWidth="1.3" />
          <path d="M12.2 11.4c2.4 2 9.2 2 11.6 0-1.4 3.4-10.2 3.4-11.6 0Z" fill="#78350F" />
          <circle cx="14" cy="18.2" r="1.45" fill="#1E293B" />
          <circle cx="22" cy="18.2" r="1.45" fill="#1E293B" />
          <circle cx="14.4" cy="17.7" r="0.5" fill="#FFFFFF" />
          <circle cx="22.4" cy="17.7" r="0.5" fill="#FFFFFF" />
          <ellipse cx="18" cy="24.5" rx="6.8" ry="4.4" fill="#FED7AA" stroke="#9A3412" strokeWidth="1.1" />
          <ellipse cx="15.6" cy="24.3" rx="1.1" ry="1.4" fill="#7C2D12" />
          <ellipse cx="20.4" cy="24.3" rx="1.1" ry="1.4" fill="#7C2D12" />
        </svg>
      );

    case 'zodiac-tiger':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="9.6" cy="10.2" r="4.1" fill="#F97316" stroke="#9A3412" strokeWidth="1.2" />
          <circle cx="26.4" cy="10.2" r="4.1" fill="#F97316" stroke="#9A3412" strokeWidth="1.2" />
          <circle cx="9.6" cy="10.2" r="2.1" fill="#FED7AA" />
          <circle cx="26.4" cy="10.2" r="2.1" fill="#FED7AA" />
          <ellipse cx="18" cy="20" rx="10.5" ry="9.8" fill="#FB923C" stroke="#9A3412" strokeWidth="1.3" />
          <path d="M18 10.6v4.6M14.2 12l1.6 2.8M21.8 12l-1.6 2.8M7.8 19.6h3.2M25 19.6h3.2" stroke="#451A03" strokeWidth="1.9" strokeLinecap="round" />
          <ellipse cx="18" cy="24.2" rx="5.2" ry="3.8" fill="#FFF7ED" />
          <circle cx="14.2" cy="18.6" r="1.4" fill="#1E293B" />
          <circle cx="21.8" cy="18.6" r="1.4" fill="#1E293B" />
          <circle cx="14.6" cy="18.1" r="0.45" fill="#FFFFFF" />
          <circle cx="22.2" cy="18.1" r="0.45" fill="#FFFFFF" />
          <path d="M15.8 22.2h4.4L18 24.8l-2.2-2.6Z" fill="#7C2D12" />
          <path d="M16.2 26c.8.8 2.8.8 3.6 0" stroke="#451A03" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'zodiac-rabbit':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <ellipse cx="13" cy="10.2" rx="3.4" ry="7.4" fill="#FFFFFF" stroke="#9D174D" strokeWidth="1.2" />
          <ellipse cx="23" cy="10.2" rx="3.4" ry="7.4" fill="#FFFFFF" stroke="#9D174D" strokeWidth="1.2" />
          <ellipse cx="13" cy="10.5" rx="1.6" ry="5.1" fill="#F9A8D4" />
          <ellipse cx="23" cy="10.5" rx="1.6" ry="5.1" fill="#F9A8D4" />
          <ellipse cx="18" cy="21.8" rx="9.8" ry="8.8" fill="#FFFFFF" stroke="#9D174D" strokeWidth="1.3" />
          <circle cx="14.2" cy="20.4" r="1.4" fill="#1E293B" />
          <circle cx="21.8" cy="20.4" r="1.4" fill="#1E293B" />
          <circle cx="14.6" cy="19.9" r="0.5" fill="#FFFFFF" />
          <circle cx="22.2" cy="19.9" r="0.5" fill="#FFFFFF" />
          <ellipse cx="11.6" cy="23.2" rx="2" ry="1.1" fill="#F9A8D4" fillOpacity="0.85" />
          <ellipse cx="24.4" cy="23.2" rx="2" ry="1.1" fill="#F9A8D4" fillOpacity="0.85" />
          <ellipse cx="18" cy="23" rx="1.6" ry="1.2" fill="#FB7185" />
          <path d="M16.2 25.4c.6.8 1.2.8 1.8.2.6.6 1.2.6 1.8-.2" stroke="#881337" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'zodiac-dragon':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-dr-f`} x1="18" y1="8" x2="18" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <path d="M10.8 11.4L8.2 4.8l5.2 4.2M25.2 11.4l2.6-6.6-5.2 4.2" fill="#FACC15" stroke="#B45309" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M14.5 10.6L18 5.2l3.5 5.4Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1" strokeLinejoin="round" />
          <rect x="8.2" y="10.2" width="19.6" height="18.6" rx="8.2" fill={`url(#${id}-dr-f)`} stroke="#064E3B" strokeWidth="1.3" />
          <ellipse cx="18" cy="23.4" rx="7.2" ry="4.4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="13.8" cy="17.4" r="1.7" fill="#FEF08A" stroke="#064E3B" strokeWidth="0.9" />
          <circle cx="22.2" cy="17.4" r="1.7" fill="#FEF08A" stroke="#064E3B" strokeWidth="0.9" />
          <circle cx="13.8" cy="17.4" r="0.9" fill="#0F172A" />
          <circle cx="22.2" cy="17.4" r="0.9" fill="#0F172A" />
          <circle cx="15.8" cy="23.2" r="0.9" fill="#92400E" />
          <circle cx="20.2" cy="23.2" r="0.9" fill="#92400E" />
          <path d="M13.6 25.4c1.4 1.1 7.4 1.1 8.8 0" stroke="#92400E" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'zodiac-snake':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-sn-b`} x1="18" y1="8" x2="18" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          {/* Chubby coiled emerald-green friendly snake */}
          <ellipse cx="18" cy="26.2" rx="11.2" ry="4.6" fill="#15803D" stroke="#064E3B" strokeWidth="1.25" />
          <ellipse cx="18" cy="22.8" rx="9" ry="4" fill={`url(#${id}-sn-b)`} stroke="#064E3B" strokeWidth="1.2" />
          <path d="M10.8 25.8c4.2 1.8 10.2 1.8 14.4 0" stroke="#FEF08A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13 21.8c3 1.4 7 1.4 10 0" stroke="#FEF08A" strokeWidth="1.35" strokeLinecap="round" />
          {/* Snake head */}
          <ellipse cx="18" cy="14" rx="7.6" ry="6.2" fill={`url(#${id}-sn-b)`} stroke="#064E3B" strokeWidth="1.3" />
          <ellipse cx="15.4" cy="10.8" rx="2.4" ry="1.1" fill="#BBF7D0" fillOpacity="0.65" transform="rotate(-18 15.4 10.8)" />
          <circle cx="14.6" cy="13.5" r="1.8" fill="#FFFFFF" stroke="#064E3B" strokeWidth="0.9" />
          <circle cx="21.4" cy="13.5" r="1.8" fill="#FFFFFF" stroke="#064E3B" strokeWidth="0.9" />
          <circle cx="14.8" cy="13.6" r="1.05" fill="#0F172A" />
          <circle cx="21.6" cy="13.6" r="1.05" fill="#0F172A" />
          <ellipse cx="12.5" cy="16" rx="1.6" ry="0.9" fill="#FB7185" fillOpacity="0.72" />
          <ellipse cx="23.5" cy="16" rx="1.6" ry="0.9" fill="#FB7185" fillOpacity="0.72" />
          <path d="M18 17.6v3.2m0 0l-1.5 1.5m1.5-1.5l1.5 1.5" stroke="#E11D48" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'zodiac-horse':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M11.6 11.4L9.4 4.8l5.6 4.1M24.4 11.4l2.2-6.6-5.6 4.1" fill="#92400E" stroke="#451A03" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M9.6 13.8c0-4 3.4-5.8 8.4-5.8s8.4 1.8 8.4 5.8v8.4c0 4.6-3.4 7.6-8.4 7.6s-8.4-3-8.4-7.6v-8.4Z" fill="#B45309" stroke="#451A03" strokeWidth="1.3" />
          <path d="M14.2 8.2c1.2 2.4 2.4 3.6 3.8 4 1.4-.4 2.6-1.6 3.8-4" fill="#451A03" />
          <path d="M16.2 12.2h3.6l-1.8 8.5-1.8-8.5Z" fill="#FEF3C7" />
          <circle cx="13.8" cy="16.4" r="1.4" fill="#0F172A" />
          <circle cx="22.2" cy="16.4" r="1.4" fill="#0F172A" />
          <circle cx="14.2" cy="15.9" r="0.45" fill="#FFFFFF" />
          <circle cx="22.6" cy="15.9" r="0.45" fill="#FFFFFF" />
          <ellipse cx="18" cy="24.8" rx="6.2" ry="4" fill="#FED7AA" stroke="#7C2D12" strokeWidth="1.1" />
          <circle cx="15.8" cy="24.6" r="1" fill="#451A03" />
          <circle cx="20.2" cy="24.6" r="1" fill="#451A03" />
        </svg>
      );

    case 'zodiac-goat':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M11.6 11.8c-3.4-2.4-2.8-6.4.8-6.2M24.4 11.8c3.4-2.4 2.8-6.4-.8-6.2" stroke="#B45309" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="7.4" cy="15.8" rx="3.3" ry="1.8" transform="rotate(-14 7.4 15.8)" fill="#E2E8F0" stroke="#475569" strokeWidth="1.1" />
          <ellipse cx="28.6" cy="15.8" rx="3.3" ry="1.8" transform="rotate(14 28.6 15.8)" fill="#E2E8F0" stroke="#475569" strokeWidth="1.1" />
          <ellipse cx="18" cy="19.6" rx="8.8" ry="9.8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.3" />
          <path d="M12.4 12.2c1.8-2.4 9.4-2.4 11.2 0-1.6 1.8-9.6 1.8-11.2 0Z" fill="#E2E8F0" />
          <circle cx="14.4" cy="17.8" r="1.4" fill="#1E293B" />
          <circle cx="21.6" cy="17.8" r="1.4" fill="#1E293B" />
          <ellipse cx="12.2" cy="20.8" rx="1.6" ry="0.9" fill="#FDA4AF" fillOpacity="0.6" />
          <ellipse cx="23.8" cy="20.8" rx="1.6" ry="0.9" fill="#FDA4AF" fillOpacity="0.6" />
          <path d="M16.2 22.8h3.6L18 25l-1.8-2.2Z" fill="#FB7185" />
          <path d="M15.4 27.6l2.6 4.4 2.6-4.4" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.1" strokeLinejoin="round" />
        </svg>
      );

    case 'zodiac-monkey':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="7.4" cy="18.2" r="4.2" fill="#92400E" stroke="#451A03" strokeWidth="1.2" />
          <circle cx="28.6" cy="18.2" r="4.2" fill="#92400E" stroke="#451A03" strokeWidth="1.2" />
          <circle cx="7.4" cy="18.2" r="2.2" fill="#FED7AA" />
          <circle cx="28.6" cy="18.2" r="2.2" fill="#FED7AA" />
          <ellipse cx="18" cy="18.8" rx="10.2" ry="9.8" fill="#A16207" stroke="#451A03" strokeWidth="1.3" />
          <path d="M18 15.8c-1.8-2.6-6.2-2.2-6.2 2 0 1.4.4 2.6 1 3.4-.8 1-.8 2.4-.2 3.8 1.4 2.2 3.4 2.8 5.4 2.8s4-.6 5.4-2.8c.6-1.4.6-2.8-.2-3.8.6-.8 1-2 1-3.4 0-4.2-4.4-4.6-6.2-2Z" fill="#FED7AA" stroke="#78350F" strokeWidth="1" />
          <circle cx="14.5" cy="17.8" r="1.45" fill="#1E293B" />
          <circle cx="21.5" cy="17.8" r="1.45" fill="#1E293B" />
          <circle cx="14.9" cy="17.3" r="0.45" fill="#FFFFFF" />
          <circle cx="21.9" cy="17.3" r="0.45" fill="#FFFFFF" />
          <ellipse cx="18" cy="21.4" rx="1.5" ry="1" fill="#78350F" />
          <path d="M14.8 23.6c1 1.3 2.2 1.8 3.2 1.8s2.2-.5 3.2-1.8" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'zodiac-rooster':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M12.4 11.4c0-3 1.8-4.8 3.6-3.6 1.2-3 4.2-2.6 4.8.8 2-.8 3.6 1.4 2.4 3.4" fill="#EF4444" stroke="#991B1B" strokeWidth="1.2" strokeLinejoin="round" />
          <ellipse cx="18" cy="20.6" rx="9.8" ry="9.4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.3" />
          <circle cx="14.2" cy="18.2" r="1.45" fill="#1E293B" />
          <circle cx="21.8" cy="18.2" r="1.45" fill="#1E293B" />
          <circle cx="14.6" cy="17.7" r="0.45" fill="#FFFFFF" />
          <circle cx="22.2" cy="17.7" r="0.45" fill="#FFFFFF" />
          <ellipse cx="18" cy="26.4" rx="2.6" ry="2.2" fill="#EF4444" stroke="#991B1B" strokeWidth="0.9" />
          <path d="M14.6 21.4h6.8L18 26l-3.4-4.6Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.15" strokeLinejoin="round" />
          <ellipse cx="11.4" cy="21" rx="1.8" ry="1" fill="#FCA5A5" fillOpacity="0.65" />
          <ellipse cx="24.6" cy="21" rx="1.8" ry="1" fill="#FCA5A5" fillOpacity="0.65" />
        </svg>
      );

    case 'zodiac-dog':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <ellipse cx="8.2" cy="19.6" rx="3.8" ry="7.4" transform="rotate(16 8.2 19.6)" fill="#92400E" stroke="#451A03" strokeWidth="1.2" />
          <ellipse cx="27.8" cy="19.6" rx="3.8" ry="7.4" transform="rotate(-16 27.8 19.6)" fill="#92400E" stroke="#451A03" strokeWidth="1.2" />
          <ellipse cx="18" cy="19.2" rx="9.8" ry="9.6" fill="#FCD34D" stroke="#92400E" strokeWidth="1.3" />
          <ellipse cx="18" cy="23.4" rx="5.2" ry="4" fill="#FEF3C7" />
          <circle cx="14.2" cy="17.2" r="1.5" fill="#1E293B" />
          <circle cx="21.8" cy="17.2" r="1.5" fill="#1E293B" />
          <circle cx="14.6" cy="16.7" r="0.5" fill="#FFFFFF" />
          <circle cx="22.2" cy="16.7" r="0.5" fill="#FFFFFF" />
          <ellipse cx="18" cy="22" rx="2.6" ry="1.8" fill="#1E293B" />
          <path d="M16.4 25.2c0 2 1.2 3.2 1.6 3.2s1.6-1.2 1.6-3.2Z" fill="#FB7185" stroke="#BE123C" strokeWidth="0.9" />
        </svg>
      );

    case 'zodiac-pig':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M10.4 13L7.2 6.8l6.4 3.4M25.6 13l3.2-6.2-6.4 3.4" fill="#F9A8D4" stroke="#9D174D" strokeWidth="1.2" strokeLinejoin="round" />
          <ellipse cx="18" cy="20" rx="10.4" ry="9.6" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.3" />
          <circle cx="14" cy="17.6" r="1.45" fill="#1E293B" />
          <circle cx="22" cy="17.6" r="1.45" fill="#1E293B" />
          <circle cx="14.4" cy="17.1" r="0.5" fill="#FFFFFF" />
          <circle cx="22.4" cy="17.1" r="0.5" fill="#FFFFFF" />
          <ellipse cx="11.2" cy="20.4" rx="1.8" ry="1" fill="#F43F5E" fillOpacity="0.45" />
          <ellipse cx="24.8" cy="20.4" rx="1.8" ry="1" fill="#F43F5E" fillOpacity="0.45" />
          <ellipse cx="18" cy="22.6" rx="5.2" ry="3.4" fill="#F472B6" stroke="#9D174D" strokeWidth="1.15" />
          <ellipse cx="16.2" cy="22.6" rx="1" ry="1.4" fill="#831843" />
          <ellipse cx="19.8" cy="22.6" rx="1" ry="1.4" fill="#831843" />
        </svg>
      );

    /* --- Authentic Cambodian Lunar & Solar Month Seasonal/Cultural Icons --- */
    case 'month-rice':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 32c0-10-3-18-8-24M18 32c0-10 3-18 8-24M18 32V6" stroke="#15803D" strokeWidth="1.9" strokeLinecap="round" />
          <ellipse cx="18" cy="9" rx="2.4" ry="4" fill="#FACC15" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="13" cy="14" rx="2.2" ry="3.8" transform="rotate(-28 13 14)" fill="#FDE047" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="23" cy="14" rx="2.2" ry="3.8" transform="rotate(28 23 14)" fill="#FDE047" stroke="#B45309" strokeWidth="0.9" />
          <ellipse cx="12" cy="20" rx="2.1" ry="3.6" transform="rotate(-38 12 20)" fill="#F59E0B" stroke="#92400E" strokeWidth="0.9" />
          <ellipse cx="24" cy="20" rx="2.1" ry="3.6" transform="rotate(38 24 20)" fill="#F59E0B" stroke="#92400E" strokeWidth="0.9" />
          <rect x="14.5" y="25.5" width="7" height="3.2" rx="1.4" fill="#EF4444" stroke="#991B1B" strokeWidth="0.9" />
        </svg>
      );

    case 'month-breeze':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-mb-sun`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
          </defs>
          <circle cx="22.5" cy="12" r="6.8" fill={`url(#${id}-mb-sun)`} stroke="#B45309" strokeWidth="1" />
          <path d="M5 17.5h15.5a3.2 3.2 0 1 0-3.2-3.2" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M4.5 22.8h22.5a3 3 0 1 1-3 3" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M9 28h10" stroke="#38BDF8" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );

    case 'month-lantern':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-ml-glow`} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="65%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#DC2626" />
            </radialGradient>
          </defs>
          <path d="M18 3.5v4.5M18 27v5.5" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          <rect x="13" y="6.8" width="10" height="3" rx="1.2" fill="#F59E0B" stroke="#78350F" strokeWidth="1" />
          <ellipse cx="18" cy="18" rx="9.4" ry="8.8" fill={`url(#${id}-ml-glow)`} stroke="#9A3412" strokeWidth="1.2" />
          <ellipse cx="18" cy="18" rx="4.2" ry="8.6" stroke="#FEF08A" strokeWidth="1" strokeOpacity="0.7" />
          <rect x="13" y="26.2" width="10" height="2.8" rx="1.1" fill="#F59E0B" stroke="#78350F" strokeWidth="1" />
        </svg>
      );

    case 'month-blossom':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M8 29c5-6 12-10 20-12" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="15" cy="14" r="4.2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="20.4" cy="17.8" r="4.2" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="18.2" cy="24" r="4.2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="11.8" cy="24" r="4.2" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="9.6" cy="17.8" r="4.2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="15" cy="19.5" r="3.4" fill="#F97316" stroke="#9A3412" strokeWidth="0.9" />
          <circle cx="27" cy="10.5" r="3.2" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.9" />
          <circle cx="27" cy="10.5" r="1.2" fill="#EA580C" />
        </svg>
      );

    case 'month-newyear':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 3v6M18 27v6M3 18h6M27 18h6M7.4 7.4l4.2 4.2M24.4 24.4l4.2 4.2M28.6 7.4l-4.2 4.2M11.6 24.4l-4.2 4.2" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 8.5l2.8 6.7 7.2.6-5.5 4.7 1.7 7-6.2-3.8-6.2 3.8 1.7-7-5.5-4.7 7.2-.6L18 8.5Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="18" cy="18.2" r="3" fill="#EF4444" stroke="#991B1B" strokeWidth="0.9" />
        </svg>
      );

    case 'month-sprout':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <ellipse cx="18" cy="29.2" rx="10.5" ry="3.2" fill="#92400E" stroke="#451A03" strokeWidth="1" />
          <path d="M18 29V15.5" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M18 19.5c-5.8-1-9.6-4.8-9.6-10.2 5.4 0 9.6 3.6 9.6 10.2Z" fill="#4ADE80" stroke="#166534" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M18 17c5.6-.8 9.6-4.6 9.6-9.8-5.2 0-9.6 3.4-9.6 9.8Z" fill="#22C55E" stroke="#166534" strokeWidth="1.15" strokeLinejoin="round" />
        </svg>
      );

    case 'month-candle':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 4c3.4 4.2 4.6 6.8 4.6 8.8a4.6 4.6 0 0 1-9.2 0c0-2 1.2-4.6 4.6-8.8Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.1" />
          <path d="M18 7.8c1.6 2 2.2 3.4 2.2 4.6a2.2 2.2 0 0 1-4.4 0c0-1.2.6-2.6 2.2-4.6Z" fill="#FEF08A" />
          <rect x="12" y="17.8" width="12" height="13.2" rx="2.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />
          <ellipse cx="18" cy="18.2" rx="6" ry="1.8" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="0.9" />
          <ellipse cx="18" cy="31" rx="9" ry="2.4" fill="#F59E0B" stroke="#78350F" strokeWidth="1" />
        </svg>
      );

    case 'month-offering':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M10 19.5c0-5 3.6-8.6 8-8.6s8 3.6 8 8.6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <path d="M18 6.5l2.8 7h-5.6L18 6.5Z" fill="#FACC15" stroke="#B45309" strokeWidth="1" strokeLinejoin="round" />
          <path d="M5.5 19.5h25L26 28.2a3 3 0 0 1-2.8 2H12.8a3 3 0 0 1-2.8-2L5.5 19.5Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.25" strokeLinejoin="round" />
          <path d="M8.5 23.2h19" stroke="#FEF08A" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'month-boat':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M5 20.5c4.5 2.5 21.5 2.5 26 0l-2-5.5c-5.5 2.2-16.5 2.2-22 0l-2 5.5Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M29 15l3.5-6.5c-.2 3-.2 6 0 8.5L29 15Z" fill="#FACC15" stroke="#B45309" strokeWidth="1" strokeLinejoin="round" />
          <path d="M12 16v-4.5M18 16v-5.5M24 16v-4.5" stroke="#FEF08A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3.5 25.5c3.5-2.2 6.5-2.2 9.5 0s6 2.2 9.5 0 6-2.2 10 0" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M5.5 30c3-1.8 5.5-1.8 8.5 0s5.5 1.8 8.5 0 5.5-1.8 8.5 0" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'month-loypratip':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 5c2.2 2.8 3 4.6 3 6a3 3 0 0 1-6 0c0-1.4.8-3.2 3-6Z" fill="#FEF08A" stroke="#EA580C" strokeWidth="1" />
          <path d="M18 12.5c2.8 2.8 4 6 4 9.2H14c0-3.2 1.2-6.4 4-9.2Z" fill="#F472B6" stroke="#9D174D" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M13.5 21.8c-4.5-.8-7-4-7.2-8 3.8 1 6 3.8 7.2 8ZM22.5 21.8c4.5-.8 7-4 7.2-8-3.8 1-6 3.8-7.2 8Z" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M5 23.2h26l-3.5 4.2H8.5L5 23.2Z" fill="#22C55E" stroke="#166534" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M4.5 30c3.5-1.6 6.5-1.6 9.5 0s6.5 1.6 9.5 0 5-1.4 8 0" stroke="#0EA5E9" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'month-heart':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-mh-fill`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="55%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#BE123C" />
            </radialGradient>
          </defs>
          <path
            d="M18 30.2S5.5 22.8 5.5 13.8a7.1 7.1 0 0 1 12.5-4.6 7.1 7.1 0 0 1 12.5 4.6c0 9-12.5 16.4-12.5 16.4Z"
            fill={`url(#${id}-mh-fill)`}
            stroke="#881337"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <ellipse cx="12.5" cy="11.8" rx="2.6" ry="1.3" fill="#FFFFFF" fillOpacity="0.6" transform="rotate(-28 12.5 11.8)" />
        </svg>
      );

    case 'month-songkran':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 5c2.2 2.4 7.5 8.8 7.5 13.8a7.5 7.5 0 0 1-15 0C10.5 13.8 15.8 7.4 18 5Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.25" />
          <ellipse cx="15" cy="17.5" rx="2" ry="3.8" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-12 15 17.5)" />
          <circle cx="28" cy="10.5" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="1" />
          <path d="M7 27.2c3-1.8 6-1.8 9 0s6 1.8 9 0 3.5-1.4 5 0" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'month-rainbow':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M5 24.5a13 13 0 0 1 26 0" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M8.5 24.5a9.5 9.5 0 0 1 19 0" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M12 24.5a6 6 0 0 1 12 0" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M15.2 24.5a2.8 2.8 0 0 1 5.6 0" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="6.5" cy="25.8" r="3.4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1" />
          <circle cx="10.2" cy="26.5" r="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1" />
          <circle cx="25.8" cy="26.5" r="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1" />
          <circle cx="29.5" cy="25.8" r="3.4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1" />
        </svg>
      );

    case 'month-snowflake':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 4v28M6 11l24 14M30 11L6 25"
            stroke="#0284C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M14.5 7.5L18 11l3.5-3.5M14.5 28.5L18 25l3.5 3.5M7 16l4-1-1-4M29 20l-4 1 1 4M26 11l1 4 4-1M10 25l-1-4-4 1"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="3.2" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function ScissorsIcon({ size = 11, color = '#64748b' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="3" stroke={color} strokeWidth="2" />
      <circle cx="6" cy="18" r="3" stroke={color} strokeWidth="2" />
      <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
