// Flat vector illustrations drawn for this app, in its palette. Decorative only.
import type { ReactNode } from 'react';

const F = '#01472e', S = '#ccd5ae', O = '#e9edc9', C = '#fefae0', M = '#a3b18a', SKIN = '#e8b996', CLAY = '#c8794f', SUN = '#f2c14e';

const Art = ({ box, className, children }: { box: string; className?: string; children: ReactNode }) => (
  <svg className={className ?? 'art'} viewBox={box} aria-hidden="true" focusable="false">{children}</svg>
);

export const FamilyArt = ({ className }: { className?: string }) => (
  <Art box="0 0 200 130" className={className}>
    <circle cx="100" cy="72" r="58" fill={O} opacity="0.16" />
    <circle cx="170" cy="24" r="11" fill={SUN} />
    <path d="M22 128v-20c0-18 12-30 28-30s28 12 28 30v20z" fill={M} />
    <circle cx="50" cy="55" r="19" fill={SKIN} />
    <path d="M31 55c0-14 8-22 19-22s20 8 19 21c-9 0-17-4-21-11-3 7-9 11-17 12z" fill="#e4e4dc" />
    <path d="M122 128v-24c0-19 13-32 30-32s30 13 30 32v24z" fill={S} />
    <circle cx="152" cy="48" r="20" fill="#c98f6b" />
    <path d="M131 52c-3-18 8-28 22-28 13 0 23 10 20 29-4-3-6-8-6-13-9 6-21 8-30 5-1 3-3 5-6 7z" fill="#4a2f23" />
    <path d="M70 128v-22c0-17 13-28 30-28s30 11 30 28v22z" fill={CLAY} />
    <circle cx="100" cy="62" r="17" fill={SKIN} />
    <path d="M83 60c0-12 8-19 18-19 9 0 17 6 16 18-8 1-16-2-20-8-3 5-8 8-14 9z" fill="#5b3a29" />
    <path d="M44 62q6 5 12 0M95 69q5 4 10 0M146 56q6 5 12 0" fill="none" stroke={F} strokeWidth="2.5" strokeLinecap="round" />
  </Art>
);

export const TasksArt = () => (
  <Art box="0 0 96 80">
    <rect x="20" y="8" width="52" height="68" rx="8" fill={F} />
    <rect x="25" y="15" width="42" height="56" rx="4" fill={C} />
    <rect x="35" y="3" width="22" height="12" rx="5" fill={M} />
    <path d="M31 28l4 4 7-8M31 45l4 4 7-8" fill="none" stroke={CLAY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M48 29h13M48 46h13M48 61h13" stroke={M} strokeWidth="4" strokeLinecap="round" />
    <circle cx="35" cy="61" r="5" fill="none" stroke={M} strokeWidth="3" />
    <circle cx="78" cy="20" r="12" fill={SUN} />
    <path d="M78 13v7l5 3" fill="none" stroke={F} strokeWidth="3" strokeLinecap="round" />
  </Art>
);

export const ThingsArt = () => (
  <Art box="0 0 96 80">
    <ellipse cx="46" cy="72" rx="40" ry="5" fill={M} opacity="0.45" />
    <circle cx="40" cy="34" r="27" fill={C} stroke={F} strokeWidth="6" />
    <path d="M60 54l20 18" stroke={F} strokeWidth="10" strokeLinecap="round" />
    <circle cx="31" cy="34" r="10" fill="none" stroke={CLAY} strokeWidth="5" />
    <path d="M41 34h18M51 34v8M58 34v6" fill="none" stroke={CLAY} strokeWidth="5" strokeLinecap="round" />
    <circle cx="80" cy="16" r="5" fill={SUN} />
  </Art>
);

export const HomeArt = () => (
  <Art box="0 0 96 80">
    <path d="M4 74q44-14 88 0z" fill={M} />
    <path d="M22 38h52v34H22z" fill={C} />
    <path d="M14 42L48 12l34 30" fill="none" stroke={F} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M41 72V54q7-8 14 0v18z" fill={CLAY} />
    <rect x="27" y="47" width="9" height="9" rx="2" fill={SUN} />
    <rect x="60" y="47" width="9" height="9" rx="2" fill={SUN} />
    <circle cx="82" cy="18" r="9" fill={CLAY} />
    <path d="M74 21l8 15 8-15z" fill={CLAY} />
    <circle cx="82" cy="18" r="3.5" fill={C} />
  </Art>
);

export const DocsArt = () => (
  <Art box="0 0 96 80">
    <path d="M10 18q0-6 6-6h20l8 9h30q6 0 6 6v40q0 6-6 6H16q-6 0-6-6z" fill={M} />
    <rect x="22" y="22" width="46" height="36" rx="4" fill={C} />
    <path d="M29 31h26M29 39h32" stroke={M} strokeWidth="4" strokeLinecap="round" />
    <path d="M10 40q0-5 5-5h65q6 0 5 6l-5 28q-1 4-6 4H16q-6 0-6-6z" fill={F} />
    <rect x="38" y="52" width="18" height="14" rx="3" fill={SUN} />
    <path d="M42 52v-4a5 5 0 0110 0v4" fill="none" stroke={SUN} strokeWidth="3.5" />
  </Art>
);
