import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../common/Navbar';

const CURRENT_YEAR = new Date().getUTCFullYear();

// Public chrome: sticky frosted header, ambient background canvas, quiet footer.
// Signed-in portals use AppShell instead, never both (no stacked chrome).
export const PublicShell: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col font-sans isolate overflow-hidden">
      {/* Subtle ambient radial background glow for all public pages */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div className="aspect-[1108/632] w-[68rem] flex-none bg-gradient-to-tr from-primary/15 via-sky-500/10 to-indigo-500/15 opacity-40 dark:opacity-25" />
      </div>

      {/* Modern micro-grid canvas overlay with radial fade */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,white_10%,transparent_75%)] bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:32px_32px]"
        aria-hidden="true"
      />

      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground bg-background/50 backdrop-blur-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-1">
          <p>
            SSDCVE · Self-Sovereign Digital Certificate Verification Engine
          </p>
          <p>
            Cryptographic SHA-256 verification · Merkle root anchoring · All timestamps recorded in UTC · {CURRENT_YEAR}
          </p>
        </div>
      </footer>
    </div>
  );
};
