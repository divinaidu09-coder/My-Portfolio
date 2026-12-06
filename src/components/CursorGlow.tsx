import { useEffect, useState } from 'react';

export function CursorGlow() {
  const [position, setPosition] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (isCoarse || prefersReducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      setPosition({ x: e.clientX, y: e.clientY, visible: true });
    };

    const handleLeave = () => {
      setPosition((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!position.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, rgba(139, 92, 246, 0.13), rgba(168, 85, 247, 0.04) 40%, transparent 72%)`,
      }}
    />
  );
}
