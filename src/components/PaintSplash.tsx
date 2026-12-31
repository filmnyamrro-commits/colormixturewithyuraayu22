import { COLOR_PALETTE } from '../data/questions';

interface PaintSplashProps {
  colorName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  mystery?: boolean;
  showFace?: boolean;
  label?: string;
  className?: string;
  variant?: 0 | 1 | 2;
}

const SIZE_CLASSES: Record<NonNullable<PaintSplashProps['size']>, string> = {
  xs: 'w-9 h-9',
  sm: 'w-14 h-14',
  md: 'w-24 h-24 sm:w-28 sm:h-28',
  lg: 'w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40',
};

const SPLASH_PATHS = [
  'M60 12 C73 8, 86 16, 90 29 C103 28, 113 40, 108 54 C117 65, 111 82, 97 86 C97 100, 82 110, 68 103 C57 115, 38 112, 33 98 C19 100, 9 87, 15 73 C6 61, 13 43, 27 39 C27 24, 42 13, 55 20 C57 16, 58 13, 60 12 Z',
  'M58 10 C75 11, 86 24, 96 22 C108 24, 112 38, 104 49 C116 58, 114 78, 99 84 C98 99, 85 109, 71 102 C61 114, 42 113, 36 99 C22 102, 10 88, 16 74 C6 63, 10 43, 25 38 C23 23, 38 10, 52 17 C54 13, 56 10, 58 10 Z',
  'M61 11 C74 10, 87 19, 88 32 C102 31, 114 43, 107 58 C116 70, 108 87, 94 89 C91 103, 75 112, 62 104 C50 114, 33 108, 30 94 C15 94, 7 79, 15 66 C8 53, 17 36, 31 35 C34 20, 48 11, 61 11 Z',
];

export function PaintSplash({
  colorName,
  size = 'lg',
  mystery = false,
  showFace = false,
  label,
  className = '',
  variant = 0,
}: PaintSplashProps) {
  const color = colorName ? COLOR_PALETTE[colorName] : undefined;
  const fill = mystery ? '#F1F5F9' : color?.hex ?? '#CBD5E1';
  const stroke = mystery ? '#94A3B8' : color?.border ?? '#64748B';
  const highlight = mystery ? '#FFFFFF' : color?.highlight ?? '#FFFFFF';
  const isDark =
    !mystery &&
    colorName !== undefined &&
    ['Black', 'Dark Blue', 'Dark Red', 'Dark Green', 'Blue-Purple', 'Purple', 'Brown'].includes(
      colorName,
    );
  const path = SPLASH_PATHS[variant];

  return (
    <div className={`flex flex-col items-center gap-1.5 ${className}`}>
      <div className={`relative ${SIZE_CLASSES[size]} flex items-center justify-center shrink-0`}>
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full drop-shadow-[0_6px_12px_rgba(15,23,42,0.14)]"
          aria-hidden="true"
        >
          {/* Cute outer splash droplets */}
          <circle cx="14" cy="24" r="5.5" fill={fill} stroke={stroke} strokeWidth="2.5" opacity={mystery ? 0.55 : 0.95} />
          <circle cx="107" cy="20" r="4.5" fill={fill} stroke={stroke} strokeWidth="2.5" opacity={mystery ? 0.55 : 0.95} />
          <circle cx="109" cy="96" r="5" fill={fill} stroke={stroke} strokeWidth="2.5" opacity={mystery ? 0.55 : 0.95} />
          <circle cx="16" cy="98" r="4" fill={fill} stroke={stroke} strokeWidth="2.5" opacity={mystery ? 0.55 : 0.95} />

          {/* Main paint splash body */}
          <path
            d={path}
            fill={fill}
            stroke={stroke}
            strokeWidth={colorName === 'White' || mystery ? '3.5' : '3'}
            strokeDasharray={mystery ? '7 5' : undefined}
            strokeLinejoin="round"
          />

          {/* Soft glossy paint highlight */}
          {!mystery && (
            <>
              <path
                d="M36 37 C43 26, 56 23, 66 26"
                fill="none"
                stroke={highlight}
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.65"
              />
              <circle cx="76" cy="31" r="3.2" fill={highlight} opacity="0.65" />
            </>
          )}

          {/* Expressive cartoon face for preschool charm */}
          {showFace && !mystery && (
            <g>
              <circle cx="48" cy="60" r="4.2" fill={isDark ? '#FFFFFF' : '#1F2937'} />
              <circle cx="72" cy="60" r="4.2" fill={isDark ? '#FFFFFF' : '#1F2937'} />
              <circle cx="49.5" cy="58.5" r="1.4" fill={isDark ? '#1F2937' : '#FFFFFF'} />
              <circle cx="73.5" cy="58.5" r="1.4" fill={isDark ? '#1F2937' : '#FFFFFF'} />
              {/* Rosy cheeks */}
              <ellipse cx="40" cy="67" rx="5" ry="3" fill={isDark ? '#FDA4AF' : '#FB7185'} opacity="0.45" />
              <ellipse cx="80" cy="67" rx="5" ry="3" fill={isDark ? '#FDA4AF' : '#FB7185'} opacity="0.45" />
              {/* Happy smile */}
              <path
                d="M52 69 Q60 78 68 69"
                fill="none"
                stroke={isDark ? '#FFFFFF' : '#1F2937'}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>

        {mystery && (
          <span
            className="font-display absolute inset-0 flex items-center justify-center text-4xl sm:text-5xl font-bold text-slate-500 select-none"
            aria-hidden="true"
          >
            ?
          </span>
        )}
      </div>

      {label && (
        <span className="font-display text-lg sm:text-xl font-bold text-slate-800 tracking-tight text-center leading-tight">
          {label}
        </span>
      )}
    </div>
  );
}

interface ColorSwatchDotProps {
  colorName: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ColorSwatchDot({ colorName, size = 'md' }: ColorSwatchDotProps) {
  const color = COLOR_PALETTE[colorName];
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 sm:w-11 sm:h-11 border-[3px]',
    lg: 'w-12 h-12 sm:w-14 sm:h-14 border-[3px]',
  };

  return (
    <span
      className={`inline-flex shrink-0 rounded-full shadow-inner relative ${sizes[size]}`}
      style={{
        backgroundColor: color?.hex ?? '#CBD5E1',
        borderColor: color?.border ?? '#64748B',
      }}
      aria-hidden="true"
    >
      <span
        className="w-2.5 h-2 rounded-full opacity-70 absolute top-1 left-1.5 rotate-[-25deg]"
        style={{ backgroundColor: color?.highlight ?? '#FFFFFF' }}
      />
    </span>
  );
}
