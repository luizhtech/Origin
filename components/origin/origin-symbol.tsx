'use client';

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  type MotionValue,
} from 'framer-motion';
import { useRef, useId } from 'react';

interface OriginSymbolProps {
  progress?: number;
  size?: number;
  stroke?: number;
  className?: string;
  completeOnScroll?: boolean;
}

export function OriginSymbol({
  progress = 0.12,
  size = 220,
  stroke = 1.5,
  className = '',
  completeOnScroll = false,
}: OriginSymbolProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `origin-grad-${uid}`;
  const glowId = `origin-glow-${uid}`;

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scrollSpring = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
  });

  const staticValue = useMotionValue(progress);
  const source: MotionValue<number> = completeOnScroll ? scrollSpring : staticValue;

  const r = size / 2 - stroke * 4;
  const c = 2 * Math.PI * r;

  const staticDash = c * (1 - progress);
  const staticDot = progress * 360 - 90;

  const dashOffset = useTransform(
    source,
    completeOnScroll ? [0, 0.85] : [0, 1],
    completeOnScroll ? [c * (1 - progress), 0] : [staticDash, staticDash],
  );

  const rotate = useTransform(source, [0, 1], [-20, 40]);

  const dotRotate = useTransform(
    source,
    completeOnScroll ? [0, 0.85] : [0, 1],
    completeOnScroll ? [progress * 360 - 90, 270] : [staticDot, staticDot],
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      <motion.svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ rotate }}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--origin))" stopOpacity="0.9" />
            <stop offset="100%" stopColor="hsl(var(--origin-glow))" stopOpacity="0.6" />
          </linearGradient>
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="hsl(var(--foreground))"
          strokeOpacity="0.06"
          strokeWidth={stroke}
        />

        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ strokeDashoffset: dashOffset }}
          filter={`url(#${glowId})`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />

        <motion.circle
          cx={size / 2}
          cy={size / 2 - r}
          r={stroke * 1.6}
          fill="hsl(var(--origin-glow))"
          style={{
            transformOrigin: `${size / 2}px ${size / 2}px`,
            rotate: dotRotate,
          }}
          filter={`url(#${glowId})`}
        />
      </motion.svg>
    </div>
  );
}

/**
 * Compact static mark — a small incomplete circle.
 * Used in nav, footer, dividers, and the lateral progress indicator.
 */
export function OriginMark({
  size = 24,
  stroke = 1.5,
  progress = 0.25,
  className = '',
  glow = false,
}: {
  size?: number;
  stroke?: number;
  progress?: number;
  className?: string;
  glow?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `mark-grad-${uid}`;
  const glowId = `mark-glow-${uid}`;

  const r = size / 2 - stroke * 2;
  const c = 2 * Math.PI * r;
  const dashOffset = c * (1 - progress);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--origin))" stopOpacity="0.9" />
          <stop offset="100%" stopColor="hsl(var(--origin-glow))" stopOpacity="0.7" />
        </linearGradient>
        {glow && (
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="hsl(var(--foreground))"
        strokeOpacity="0.1"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={dashOffset}
        filter={glow ? `url(#${glowId})` : undefined}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <circle
        cx={size / 2}
        cy={size / 2 - r}
        r={stroke * 1.3}
        fill="hsl(var(--origin-glow))"
        transform={`rotate(${progress * 360 - 90} ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}
