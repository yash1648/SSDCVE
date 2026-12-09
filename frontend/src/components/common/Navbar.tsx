import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, LogIn, UserPlus, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ModeToggle } from './ModeToggle';

const roleDashboard: Record<string, string> = {
  ADMIN: '/admin',
  ISSUER: '/issuer',
  HOLDER: '/holder',
  VERIFIER: '/verifier',
};

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const dashboardPath = user ? roleDashboard[user.role] : null;

  const isActive = (path: string) => {
    if (path === '/verify') {
      return location.pathname === '/verify' || (location.pathname.startsWith('/verify/') && location.pathname !== '/verify/batch');
    }
    if (path === '/verify/batch') {
      return location.pathname.startsWith('/verify/batch');
    }
    if (path === '/chain') {
      return location.pathname.startsWith('/chain');
    }
    if (dashboardPath && path === dashboardPath) {
      return location.pathname === dashboardPath || location.pathname.startsWith(`${dashboardPath}/`);
    }
    return location.pathname === path;
  };

  const desktopLinkCls = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      active
        ? 'bg-primary/10 text-primary font-semibold'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
    }`;

  const mobileLinkCls = (active: boolean) =>
    `flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium min-h-[44px] transition-colors ${
      active
        ? 'bg-primary/10 text-primary font-semibold'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
    }`;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand mark & Status pulse & Desktop nav */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md p-1"
              aria-label="SSDCVE Home"
            >
              <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
              <span className="font-display font-bold tracking-tight text-foreground">SSDCVE</span>
            </Link>

            {/* Ambient status pulse chip visible on xl+ screens so tablet nav never crowds */}
            <div
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border border-status-verified/20 bg-status-verified/10 text-status-verified select-none"
              role="status"
              aria-label="Registry Online · Merkle Anchored"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-status-verified animate-pulse motion-reduce:animate-none shrink-0"
                aria-hidden="true"
              />
              <span>Registry Online · Merkle Anchored</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            <Link to="/verify" className={desktopLinkCls(isActive('/verify'))}>
              Verify Single
            </Link>
            <Link to="/verify/batch" className={desktopLinkCls(isActive('/verify/batch'))}>
              Batch Verification
            </Link>
            <Link to="/chain" className={desktopLinkCls(isActive('/chain'))}>
              Chain Explorer
            </Link>
            {isAuthenticated && dashboardPath && (
              <Link to={dashboardPath} className={desktopLinkCls(isActive(dashboardPath))}>
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Right: Action cluster & Mobile menu button */}
        <div className="flex items-center gap-2">
          <ModeToggle />

          {isAuthenticated && user ? (
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm text-muted-foreground max-w-[150px] truncate" title={user.fullName}>
                {user.fullName}
              </span>
              <Badge variant="outline">{user.role}</Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                aria-label="Logout"
                className="min-h-[44px]"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild className="min-h-[44px]">
                <Link to="/login">
                  <LogIn className="w-4 h-4" />
                  <span>Sign in</span>
                </Link>
              </Button>
              <Button size="sm" asChild className="min-h-[44px]">
                <Link to="/register">
                  <UserPlus className="w-4 h-4" />
                  <span>Create account</span>
                </Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="md:hidden border-t border-border/40 py-4 px-4 space-y-1 bg-background/95 backdrop-blur-md"
          role="region"
          aria-label="Mobile navigation"
        >
          <Link
            to="/verify"
            className={mobileLinkCls(isActive('/verify'))}
            onClick={() => setMobileMenuOpen(false)}
          >
            Verify Single
          </Link>
          <Link
            to="/verify/batch"
            className={mobileLinkCls(isActive('/verify/batch'))}
            onClick={() => setMobileMenuOpen(false)}
          >
            Batch Verification
          </Link>
          <Link
            to="/chain"
            className={mobileLinkCls(isActive('/chain'))}
            onClick={() => setMobileMenuOpen(false)}
          >
            Chain Explorer
          </Link>
          {isAuthenticated && dashboardPath && (
            <Link
              to={dashboardPath}
              className={mobileLinkCls(isActive(dashboardPath))}
              onClick={() => setMobileMenuOpen(false)}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
          )}

          <div className="pt-3 mt-2 border-t border-border/40 space-y-2">
            {isAuthenticated && user ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-1.5 text-sm text-muted-foreground">
                  <span className="truncate font-medium">{user.fullName}</span>
                  <Badge variant="outline">{user.role}</Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full justify-start min-h-[44px]"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Button variant="ghost" size="sm" asChild className="w-full justify-start min-h-[44px]">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <LogIn className="w-4 h-4" />
                    <span>Sign in</span>
                  </Link>
                </Button>
                <Button size="sm" asChild className="w-full justify-start min-h-[44px]">
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    <UserPlus className="w-4 h-4" />
                    <span>Create account</span>
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

