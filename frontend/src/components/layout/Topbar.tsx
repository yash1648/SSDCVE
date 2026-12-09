import React, { useEffect, useRef, useState } from 'react';
import { useAuth, getRoleDashboardPath } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { verifierApi } from '../../lib/api';
import { ModeToggle } from '../common/ModeToggle';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { LogOut, User, Menu, LayoutDashboard } from 'lucide-react';

interface TopbarProps {
  onToggleMobileMenu?: () => void;
  title?: string;
}

export const Topbar: React.FC<TopbarProps> = ({ onToggleMobileMenu, title }) => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Dynamic connection query to monitor live registry connectivity
  const { isError } = useQuery({
    queryKey: ['registry-health-status'],
    queryFn: verifierApi.getChainStatus,
    staleTime: 60000,
    refetchInterval: 60000,
    retry: false,
  });

  const isRegistryOnline = !isError;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  return (
    <header className="h-16 border-b border-border/80 bg-background/85 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted min-h-[44px] min-w-[44px] flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        {title && (
          <h1 className="font-display text-lg font-bold tracking-tight text-foreground truncate">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Dynamic connection status chip with glowing green pulse */}
        <div
          className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border select-none transition-colors ${
            isRegistryOnline
              ? 'border-status-verified/20 bg-status-verified/10 text-status-verified'
              : 'border-status-revoked/20 bg-status-revoked/10 text-status-revoked'
          }`}
          role="status"
          aria-label={isRegistryOnline ? 'Registry Active' : 'Registry Unavailable'}
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isRegistryOnline
                ? 'bg-status-verified shadow-[0_0_8px_hsl(var(--status-verified))] animate-pulse motion-reduce:animate-none'
                : 'bg-status-revoked'
            }`}
            aria-hidden="true"
          />
          <span>{isRegistryOnline ? 'Registry Active' : 'Registry Unavailable'}</span>
        </div>

        {user ? (
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold text-foreground hidden sm:block max-w-[140px] truncate" title={user.fullName}>
              {user.fullName}
            </span>
            <Badge variant="outline" className="text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider hidden sm:inline-flex">
              {user.role}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="hidden sm:inline-flex gap-1.5 text-xs text-muted-foreground hover:text-foreground min-h-[44px] px-3 transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label="Account menu"
                className="min-h-[44px] min-w-[44px] rounded-full bg-muted border border-border flex items-center justify-center text-foreground font-semibold text-xs hover:bg-muted/90 hover:border-primary/50 transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {user.fullName ? user.fullName[0].toUpperCase() : <User className="w-4 h-4" />}
              </button>
              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-lg border border-border bg-card p-1.5 shadow-lg z-50 animate-in fade-in-50 zoom-in-95 duration-100"
                >
                  <div className="px-2.5 py-2 border-b border-border/60 mb-1">
                    <p className="text-xs font-semibold text-foreground truncate">{user.fullName}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                    <div className="mt-1">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                        {user.role}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={getRoleDashboardPath(user.role)}
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer min-h-[44px]"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    My dashboard
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer active:bg-muted/80 min-h-[44px]"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : null}

        <ModeToggle />
      </div>
    </header>
  );
};
