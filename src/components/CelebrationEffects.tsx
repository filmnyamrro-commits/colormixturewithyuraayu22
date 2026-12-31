import type { CSSProperties } from 'react';
import { Star } from 'lucide-react';

interface StarBurstProps {
  triggerKey: number | string;
}

const BURST_ITEMS = [
  { tx: '-88px', ty: '-72px', rot: '-40deg', color: '#FACC15', size: 28 },
  { tx: '88px', ty: '-68px', rot: '45deg', color: '#F97316', size: 26 },
  { tx: '-110px', ty: '4px', rot: '-25deg', color: '#F472B6', size: 22 },
  { tx: '110px', ty: '10px', rot: '30deg', color: '#38BDF8', size: 22 },
  { tx: '-64px', ty: '-102px', rot: '20deg', color: '#34D399', size: 20 },
  { tx: '60px', ty: '-104px', rot: '-35deg', color: '#A78BFA', size: 22 },
  { tx: '-74px', ty: '68px', rot: '-50deg', color: '#FACC15', size: 20 },
  { tx: '76px', ty: '64px', rot: '50deg', color: '#FB7185', size: 24 },
];

export function StarBurst({ triggerKey }: StarBurstProps) {
  return (
    <div
      key={triggerKey}
      className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
      aria-hidden="true"
    >
      {BURST_ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="animate-star-burst absolute"
          style={
            {
              '--tx': item.tx,
              '--ty': item.ty,
              '--rot': item.rot,
            } as CSSProperties
          }
        >
          <Star
            size={item.size}
            fill={item.color}
            color="#FFFFFF"
            strokeWidth={1.5}
            className="drop-shadow-sm"
          />
        </span>
      ))}
    </div>
  );
}

const CONFETTI_PIECES = [
  { left: '4%', color: '#EF4444', delay: '0s', dur: '3.1s', rot: '420deg', shape: 'circle' },
  { left: '10%', color: '#FACC15', delay: '0.2s', dur: '3.6s', rot: '-360deg', shape: 'rect' },
  { left: '16%', color: '#3B82F6', delay: '0.45s', dur: '2.9s', rot: '540deg', shape: 'rect' },
  { left: '22%', color: '#22C55E', delay: '0.1s', dur: '3.8s', rot: '-480deg', shape: 'circle' },
  { left: '29%', color: '#F472B6', delay: '0.35s', dur: '3.2s', rot: '380deg', shape: 'rect' },
  { left: '36%', color: '#A855F7', delay: '0.55s', dur: '3.4s', rot: '-520deg', shape: 'circle' },
  { left: '42%', color: '#F97316', delay: '0.05s', dur: '3.7s', rot: '460deg', shape: 'rect' },
  { left: '49%', color: '#38BDF8', delay: '0.25s', dur: '3.0s', rot: '-400deg', shape: 'circle' },
  { left: '56%', color: '#FACC15', delay: '0.4s', dur: '3.5s', rot: '510deg', shape: 'rect' },
  { left: '63%', color: '#EF4444', delay: '0.15s', dur: '3.3s', rot: '-390deg', shape: 'circle' },
  { left: '70%', color: '#22C55E', delay: '0.5s', dur: '3.9s', rot: '440deg', shape: 'rect' },
  { left: '76%', color: '#A855F7', delay: '0.3s', dur: '2.8s', rot: '-460deg', shape: 'rect' },
  { left: '83%', color: '#F97316', delay: '0.6s', dur: '3.4s', rot: '390deg', shape: 'circle' },
  { left: '89%', color: '#3B82F6', delay: '0.12s', dur: '3.6s', rot: '-510deg', shape: 'rect' },
  { left: '95%', color: '#F472B6', delay: '0.38s', dur: '3.1s', rot: '480deg', shape: 'circle' },
  { left: '14%', color: '#34D399', delay: '0.7s', dur: '3.5s', rot: '320deg', shape: 'circle' },
  { left: '33%', color: '#FBBF24', delay: '0.8s', dur: '3.2s', rot: '-420deg', shape: 'rect' },
  { left: '53%', color: '#FB7185', delay: '0.65s', dur: '3.7s', rot: '400deg', shape: 'circle' },
  { left: '73%', color: '#60A5FA', delay: '0.75s', dur: '3.0s', rot: '-360deg', shape: 'rect' },
  { left: '91%', color: '#C084FC', delay: '0.85s', dur: '3.4s', rot: '450deg', shape: 'circle' },
];

export function ConfettiShower() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-30"
      aria-hidden="true"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className={`animate-confetti-fall absolute top-0 ${
            piece.shape === 'circle' ? 'w-3.5 h-3.5 rounded-full' : 'w-3 h-5 rounded-sm'
          }`}
          style={
            {
              left: piece.left,
              backgroundColor: piece.color,
              '--c-delay': piece.delay,
              '--c-dur': piece.dur,
              '--c-rot': piece.rot,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
