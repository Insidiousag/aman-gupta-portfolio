'use client';

import { useState, useSyncExternalStore } from 'react';
import { Canvas } from '@react-three/fiber';
import { AGMonogramScene } from '@/components/three/ag-monogram-scene';
import { Hero3DFallback } from '@/components/three/hero-fallback';
import { ThreeErrorBoundary } from '@/components/three/three-error-boundary';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

function subscribeViewport(callback: () => void) {
  window.addEventListener('resize', callback, { passive: true });
  return () => window.removeEventListener('resize', callback);
}

function getCompactSnapshot() {
  return window.innerWidth < 768;
}

function getCompactServerSnapshot() {
  return false;
}

export function AGIdentityCanvas() {
  const reducedMotion = useReducedMotion();
  const isCompact = useSyncExternalStore(
    subscribeViewport,
    getCompactSnapshot,
    getCompactServerSnapshot,
  );
  const [webglReady, setWebglReady] = useState<boolean>(() => detectWebGLSupport());

  if (reducedMotion || !webglReady) {
    return <Hero3DFallback />;
  }

  return (
    <ThreeErrorBoundary fallback={<Hero3DFallback />}>
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-slate-800/75 bg-gradient-to-br from-[#080d1d]/90 via-[#05070e]/95 to-[#0b1024]/90 shadow-[0_30px_90px_-30px_rgba(34,211,238,0.22)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.16),transparent_60%),radial-gradient(circle_at_75%_25%,rgba(139,92,246,0.12),transparent_48%)]" />

        <Canvas
          dpr={isCompact ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 5.2], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              setWebglReady(false);
            });
          }}
        >
          <AGMonogramScene compact={isCompact} />
        </Canvas>

        {/* Subtle HUD telemetry corner */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between text-[11px] font-mono text-slate-400/90">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800/90 bg-slate-950/70 px-2.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse-slow" />
            AG // 3D IDENTITY CORE
          </span>
          <span className="hidden rounded-full border border-slate-800/90 bg-slate-950/70 px-2.5 py-1 backdrop-blur-md sm:inline-flex">
            MOVE CURSOR TO ORBIT
          </span>
        </div>
      </div>
    </ThreeErrorBoundary>
  );
}
