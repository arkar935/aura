'use client';

export function PlayingDot({ className = '' }: { className?: string }) {
  return <span className={`playing-dot ${className}`} aria-hidden />;
}
