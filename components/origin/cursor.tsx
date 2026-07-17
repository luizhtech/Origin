'use client';

import { useEffect, useRef } from 'react';

const R = 14;
const C = 2 * Math.PI * R;

export function Cursor() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    // Hide native cursor
    document.body.style.cursor = 'none';

    const container = containerRef.current;
    if (!container) return;
    const svg = container.querySelector('svg') as SVGSVGElement;
    const circle = container.querySelector('#cursor-arc') as SVGCircleElement;
    const dot = container.querySelector('#cursor-dot') as SVGCircleElement;
    const linkLine = container.querySelector('#cursor-link-line') as SVGLineElement;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let raf = 0;
    let scrollProgress = 0;
    let arcProgress = 0.12;
    let targetArc = 0.12;
    let scale = 1;
    let targetScale = 1;
    let opacity = 0;
    let targetOpacity = 1;
    let dotScale = 1;
    let targetDotScale = 1;
    let glow = 0;
    let targetGlow = 0;
    let hue = 0;
    let targetHue = 0;
    let linkX = 0;
    let linkY = 0;
    let linkOpacity = 0;
    let targetLinkOpacity = 0;
    let linkTargetX = 0;
    let linkTargetY = 0;
    let finalPulse = 0;
    let finalPulseActive = false;
    let lastCTAState = false;

    const SIZE = 32;
    const ARC_START = 0.12;

    svg.style.position = 'fixed';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100vw';
    svg.style.height = '100vh';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '9999';
    svg.style.opacity = '0';
    svg.style.transition = 'opacity 0.8s ease';
    svg.style.willChange = 'opacity';

    circle.setAttribute('stroke-dasharray', `${C}`);
    dot.setAttribute('r', '1.5');

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? window.scrollY / max : 0;
      // Map 0..1 scroll to 0.12..1.0 arc
      targetArc = 0.12 + scrollProgress * 0.88;

      // Detect entering final CTA (last 12% of page)
      const inCTA = scrollProgress > 0.88;
      if (inCTA && !lastCTAState) {
        finalPulseActive = true;
        finalPulse = 0;
      }
      lastCTAState = inCTA;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Buttons / CTAs
      if (target.closest('a, button, [data-cursor-hover]')) {
        targetScale = 1.6;
        targetGlow = 1;
        targetDotScale = 0.5;
        targetHue = 0;
        targetLinkOpacity = 0;
        return;
      }

      // Cards
      if (target.closest('[data-cursor-card], .card-premium')) {
        targetScale = 1.35;
        targetGlow = 0.5;
        targetDotScale = 0.8;
        targetHue = 1;
        targetLinkOpacity = 0;
        return;
      }

      // Companies — draw a line
      const companyEl = target.closest('[data-cursor-link]');
      if (companyEl) {
        const rect = companyEl.getBoundingClientRect();
        linkTargetX = rect.left + rect.width / 2;
        linkTargetY = rect.top + rect.height / 2;
        targetLinkOpacity = 1;
        targetScale = 1;
        targetGlow = 0;
        targetDotScale = 1;
        targetHue = 0;
        return;
      }

      // Links (nav, footer)
      if (target.closest('a')) {
        targetScale = 0.75;
        targetGlow = 0;
        targetDotScale = 1.2;
        targetHue = 0;
        targetLinkOpacity = 0;
        return;
      }

      // Default
      targetScale = 1;
      targetGlow = 0;
      targetDotScale = 1;
      targetHue = 0;
      targetLinkOpacity = 0;
    };

    const tick = () => {
      // Lerp position
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;

      // Lerp arc progress
      arcProgress += (targetArc - arcProgress) * 0.04;

      // Lerp scale
      scale += (targetScale - scale) * 0.12;

      // Lerp opacity
      opacity += (targetOpacity - opacity) * 0.1;
      svg.style.opacity = String(opacity);

      // Lerp dot scale
      dotScale += (targetDotScale - dotScale) * 0.15;

      // Lerp glow
      glow += (targetGlow - glow) * 0.1;

      // Lerp hue (0 = white, 1 = origin color)
      hue += (targetHue - hue) * 0.08;

      // Lerp link
      linkOpacity += (targetLinkOpacity - linkOpacity) * 0.12;
      linkX += (linkTargetX - linkX) * 0.15;
      linkY += (linkTargetY - linkY) * 0.15;

      // Final CTA pulse
      if (finalPulseActive) {
        finalPulse += 0.015;
        if (finalPulse >= 1) {
          finalPulseActive = false;
        }
      }
      const pulseScale = finalPulseActive ? 1 + Math.sin(finalPulse * Math.PI) * 0.4 : 1;

      // Compute arc dashoffset
      const effectiveArc = Math.min(arcProgress, 1);
      const dashOffset = C * (1 - effectiveArc);

      // Compute dot angle
      const dotAngle = effectiveArc * 360 - 90;
      const dotRad = (dotAngle * Math.PI) / 180;
      const dotX = curX + Math.cos(dotRad) * R * scale * pulseScale;
      const dotY = curY + Math.sin(dotRad) * R * scale * pulseScale;

      // Stroke color: interpolate white -> origin
      const strokeColor = hue > 0.5 ? 'hsl(var(--origin))' : `rgba(255,255,255,${0.5 + glow * 0.4})`;
      circle.setAttribute('stroke', strokeColor);
      circle.setAttribute('stroke-dashoffset', String(dashOffset));
      circle.setAttribute('stroke-width', String(1 + glow * 0.5));

      // Position the ring via transform on the group
      const ringTransform = `translate(${curX}px, ${curY}px) scale(${scale * pulseScale})`;
      const ringGroup = container.querySelector('#cursor-ring-group') as SVGGElement;
      ringGroup.setAttribute('transform', ringTransform);

      // Position dot
      dot.setAttribute('cx', String(dotX));
      dot.setAttribute('cy', String(dotY));
      dot.setAttribute('r', String(1.5 * dotScale));
      dot.setAttribute('fill', hue > 0.5 ? 'hsl(var(--origin-glow))' : 'rgba(255,255,255,0.8)');

      // Glow filter toggle
      if (glow > 0.1) {
        circle.setAttribute('filter', 'url(#cursor-glow)');
        dot.setAttribute('filter', 'url(#cursor-glow)');
      } else {
        circle.removeAttribute('filter');
        dot.removeAttribute('filter');
      }

      // Link line
      if (linkOpacity > 0.01) {
        linkLine.setAttribute('x1', String(curX));
        linkLine.setAttribute('y1', String(curY));
        linkLine.setAttribute('x2', String(linkX));
        linkLine.setAttribute('y2', String(linkY));
        linkLine.setAttribute('stroke', 'rgba(255,255,255,0.15)');
        linkLine.setAttribute('stroke-width', '0.5');
        linkLine.setAttribute('opacity', String(linkOpacity));
      } else {
        linkLine.setAttribute('opacity', '0');
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('scroll', onScroll);
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden>
      <svg
        width="100vw"
        height="100vh"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        <defs>
          <filter id="cursor-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <line
          id="cursor-link-line"
          x1="0"
          y1="0"
          x2="0"
          y2="0"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.5"
          opacity="0"
        />

        <g id="cursor-ring-group" transform="translate(50vw, 50vh)">
          <circle
            id="cursor-arc"
            cx="0"
            cy="0"
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * 0.88}
            transform="rotate(-90)"
          />
          <circle
            id="cursor-dot"
            cx="0"
            cy={-R}
            r="1.5"
            fill="rgba(255,255,255,0.8)"
          />
        </g>
      </svg>
    </div>
  );
}
