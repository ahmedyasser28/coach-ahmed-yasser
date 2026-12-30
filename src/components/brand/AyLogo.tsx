export interface AyLogoProps {
  className?: string;
  variant?: 'mark' | 'lockup' | 'monochrome';
  size?: 'sm' | 'md' | 'lg';
  sublabel?: string;
}

/**
 * Pixel-accurate geometric AY monogram traced from Coach Ahmed Yasser's
 * approved branding sheet (assets/branding/2026_12_30_13_09_IMG_7375.PNG,
 * bottom interlocking concept, exact 361x262 -> 100x72.6 proportions).
 *
 * Shared directly with src/scenes/AyEmblemScene.ts so 2D and 3D geometry match 1:1.
 */
export const AY_PART_A_POINTS: Array<[number, number]> = [
  [46.3, 0],
  [0, 60.4],
  [16.2, 60.4],
  [23.9, 49.4],
  [56.8, 49.4],
  [50.2, 39.2],
  [32.1, 39.2],
  [45.3, 21.0],
  [64.0, 50.1],
  [71.0, 38.0],
];

export const AY_PART_Y_POINTS: Array<[number, number]> = [
  [87.3, 13.8],
  [100.0, 13.8],
  [63.4, 72.6],
  [28.5, 72.6],
  [36.0, 61.7],
  [57.5, 61.7],
  [71.0, 39.5],
];

function ptsToPath(pts: Array<[number, number]>): string {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ') + ' Z';
}

export const AY_PATH_A = ptsToPath(AY_PART_A_POINTS);
export const AY_PATH_Y = ptsToPath(AY_PART_Y_POINTS);

export function AyMarkSvg({
  className = 'w-11 h-8',
  accent = true,
  fill = '#EEECE6',
}: {
  className?: string;
  accent?: boolean;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 72.6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={AY_PATH_A} fill={fill} />
      <path d={AY_PATH_Y} fill={fill} />
      {accent && (
        <path
          d="M87.3 13.8 L100 13.8 L96.2 19.6 L83.4 19.6 Z"
          fill="#345DDF"
        />
      )}
    </svg>
  );
}

export function AyLogo({
  className = '',
  variant = 'lockup',
  size = 'md',
  sublabel = 'COACH',
}: AyLogoProps) {
  const isMono = variant === 'monochrome';
  const markSizes = {
    sm: 'w-9 h-[26px]',
    md: 'w-11 h-8',
    lg: 'w-16 h-[46px]',
  };

  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <AyMarkSvg className={markSizes[size]} accent={!isMono} />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-3.5 select-none ${className}`}
      dir="ltr"
    >
      <AyMarkSvg className={markSizes[size]} accent={!isMono} />
      <span className="h-6 sm:h-7 w-px bg-white/25 shrink-0" aria-hidden="true" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.06em] sm:tracking-[0.08em] text-[#EEECE6] uppercase whitespace-nowrap ${
            size === 'lg'
              ? 'text-2xl sm:text-[26px]'
              : size === 'sm'
              ? 'text-[13px] sm:text-[15px]'
              : 'text-lg sm:text-xl'
          }`}
        >
          AHMED YASSER
        </span>
        <span className="mt-1 flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] font-medium tracking-[0.3em] sm:tracking-[0.38em] text-[#929BA5] uppercase">
          <span
            className={`hidden sm:inline-block h-px w-4 ${
              isMono
                ? 'bg-[#929BA5]/60'
                : 'bg-gradient-to-r from-transparent to-[#345DDF]'
            }`}
            aria-hidden="true"
          />
          {sublabel}
          <span
            className={`hidden sm:inline-block h-px w-4 ${
              isMono
                ? 'bg-[#929BA5]/60'
                : 'bg-gradient-to-l from-transparent to-[#345DDF]'
            }`}
            aria-hidden="true"
          />
        </span>
      </span>
    </span>
  );
}
