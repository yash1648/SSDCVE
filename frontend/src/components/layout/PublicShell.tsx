import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../common/Navbar';

const CURRENT_YEAR = new Date().getUTCFullYear();

// Public chrome: sticky frosted header, content, quiet footer.
// Signed-in portals use AppShell instead, never both (no stacked chrome).
export const PublicShell: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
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

