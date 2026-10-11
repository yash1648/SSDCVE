import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Building2,
  FileText,
  KeyRound,
  PlusCircle,
  Wallet,
  FileCheck2,
  Layers,
  Search,
  History,
  Activity,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onCloseMobile }) => {
  const { user, role: ctxRole } = useAuth();
  const role = ctxRole || user?.role;
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // If in a mobile drawer, force expanded display
  const isCollapsed = onCloseMobile ? false : collapsed;

  // Show the portal matching the current route (an ADMIN can visit every
  // portal, so role alone picks the wrong section). Fall back to the
  // user's own portal when the route is not portal-specific.
  const path = location.pathname;
  const activePortal: 'admin' | 'issuer' | 'holder' | 'verifier' | null =
    path.startsWith('/admin')
      ? 'admin'
      : path.startsWith('/issuer')
        ? 'issuer'
        : path.startsWith('/holder')
          ? 'holder'
          : path.startsWith('/verifier')
            ? 'verifier'
            : null;

  const portal =
    activePortal ||
    (role === 'ADMIN'
      ? 'admin'
      : role === 'ISSUER'
        ? 'issuer'
        : role === 'HOLDER'
          ? 'holder'
          : role === 'VERIFIER'
            ? 'verifier'
            : null);

  const portalTitle =
    portal === 'admin'
      ? 'Admin Console'
      : portal === 'issuer'
        ? 'Issuer Portal'
        : portal === 'holder'
          ? 'Student Wallet'
          : portal === 'verifier'
            ? 'Verifier Portal'
            : role || 'Verification Engine';

  const isItemActive = (to: string, end?: boolean) => {
    if (end) {
      return location.pathname === to;
    }
    // Route aliases
    if (to === '/issuer/issue') {
      return location.pathname === '/issuer/issue' || location.pathname === '/issuer/credentials/new';
    }
    if (to === '/issuer/activity') {
      return location.pathname === '/issuer/activity' || location.pathname === '/issuer/verifications';
    }
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const navItemClass = (to: string, end?: boolean) => {
    const active = isItemActive(to, end);
    return `group flex items-center min-h-[44px] transition-colors border-l-[3px] rounded-r-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-[0.98] ${
      isCollapsed
        ? 'w-11 h-11 mx-auto justify-center px-0'
        : 'w-full gap-3 px-3 py-2.5 text-sm font-medium'
    } ${
      active
        ? 'border-l-primary bg-primary/10 text-primary font-semibold'
        : 'border-l-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
    }`;
  };

  const sectionLabel = (label: string) =>
    isCollapsed ? (
      <div className="my-2 border-t border-border/40 mx-2" />
    ) : (
      <div className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        {label}
      </div>
    );

  const linkLabel = (label: string) => (isCollapsed ? null : <span>{label}</span>);

  return (
    <aside
      className={`${
        isCollapsed ? 'w-16' : 'w-64'
      } border-r border-border bg-card flex flex-col h-full transition-[width] duration-200 ease-out select-none`}
    >
      {/* Header with brand mark, active portal title, and collapse/expand toggle */}
      <div className="h-16 px-4 border-b border-border flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <span className="font-display font-bold text-sm tracking-tight text-foreground block truncate">
                SSD-CVE
              </span>
              <span className="text-[10px] text-muted-foreground tracking-wider block font-medium uppercase truncate">
                {portalTitle}
              </span>
            </div>
          )}
        </div>
        {!onCloseMobile && (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-2 sm:px-3 py-4 space-y-5">
        {/* Public section */}
        <div className="space-y-1">
          {sectionLabel('Public')}
          <NavLink
            to="/chain"
            title="Chain record"
            aria-label="Chain record"
            className={() => navItemClass('/chain')}
            onClick={onCloseMobile}
          >
            <Activity className="w-4 h-4 shrink-0" />
            {linkLabel('Chain record')}
          </NavLink>
          <NavLink
            to="/verify"
            title="Public verify"
            aria-label="Public verify"
            className={() => navItemClass('/verify')}
            onClick={onCloseMobile}
          >
            <FileCheck2 className="w-4 h-4 shrink-0" />
            {linkLabel('Public verify')}
          </NavLink>
        </div>

        {/* Admin Navigation */}
        {portal === 'admin' && role === 'ADMIN' && (
          <div className="space-y-1 pt-2 border-t border-border/60">
            {sectionLabel('Admin')}
            <NavLink
              to="/admin"
              end
              title="Overview"
              aria-label="Overview"
              className={() => navItemClass('/admin', true)}
              onClick={onCloseMobile}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              {linkLabel('Overview')}
            </NavLink>
            <NavLink
              to="/admin/issuers"
              title="Institutions"
              aria-label="Institutions"
              className={() => navItemClass('/admin/issuers')}
              onClick={onCloseMobile}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              {linkLabel('Institutions')}
            </NavLink>
            <NavLink
              to="/admin/users"
              title="Accounts"
              aria-label="Accounts"
              className={() => navItemClass('/admin/users')}
              onClick={onCloseMobile}
            >
              <Users className="w-4 h-4 shrink-0" />
              {linkLabel('Accounts')}
            </NavLink>
            <NavLink
              to="/admin/verifications"
              title="Audit"
              aria-label="Audit"
              className={() => navItemClass('/admin/verifications')}
              onClick={onCloseMobile}
            >
              <Activity className="w-4 h-4 shrink-0" />
              {linkLabel('Audit')}
            </NavLink>
          </div>
        )}

        {/* Issuer Navigation */}
        {portal === 'issuer' && (role === 'ISSUER' || role === 'ADMIN') && (
          <div className="space-y-1 pt-2 border-t border-border/60">
            {sectionLabel('Issuer')}
            <NavLink
              to="/issuer"
              end
              title="My institution"
              aria-label="My institution"
              className={() => navItemClass('/issuer', true)}
              onClick={onCloseMobile}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              {linkLabel('My institution')}
            </NavLink>
            <NavLink
              to="/issuer/keys"
              title="Keys"
              aria-label="Keys"
              className={() => navItemClass('/issuer/keys')}
              onClick={onCloseMobile}
            >
              <KeyRound className="w-4 h-4 shrink-0" />
              {linkLabel('Keys')}
            </NavLink>
            <NavLink
              to="/issuer/issue"
              title="Issue new"
              aria-label="Issue new"
              className={() => navItemClass('/issuer/issue')}
              onClick={onCloseMobile}
            >
              <PlusCircle className="w-4 h-4 shrink-0" />
              {linkLabel('Issue new')}
            </NavLink>
            <NavLink
              to="/issuer/credentials"
              title="Issued list"
              aria-label="Issued list"
              className={() => navItemClass('/issuer/credentials')}
              onClick={onCloseMobile}
            >
              <FileText className="w-4 h-4 shrink-0" />
              {linkLabel('Issued list')}
            </NavLink>
            <NavLink
              to="/issuer/activity"
              title="Activity"
              aria-label="Activity"
              className={() => navItemClass('/issuer/activity')}
              onClick={onCloseMobile}
            >
              <Activity className="w-4 h-4 shrink-0" />
              {linkLabel('Activity')}
            </NavLink>
          </div>
        )}

        {/* Holder Navigation */}
        {portal === 'holder' && (role === 'HOLDER' || role === 'ADMIN') && (
          <div className="space-y-1 pt-2 border-t border-border/60">
            {sectionLabel('Holder')}
            <NavLink
              to="/holder"
              end
              title="My wallet"
              aria-label="My wallet"
              className={() => navItemClass('/holder', true)}
              onClick={onCloseMobile}
            >
              <Wallet className="w-4 h-4 shrink-0" />
              {linkLabel('My wallet')}
            </NavLink>
          </div>
        )}

        {/* Verifier Navigation */}
        {portal === 'verifier' && (role === 'VERIFIER' || role === 'ADMIN') && (
          <div className="space-y-1 pt-2 border-t border-border/60">
            {sectionLabel('Verifier')}
            <NavLink
              to="/verifier"
              end
              title="Checker home"
              aria-label="Checker home"
              className={() => navItemClass('/verifier', true)}
              onClick={onCloseMobile}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              {linkLabel('Checker home')}
            </NavLink>
            <NavLink
              to="/verifier/verify"
              title="Single check"
              aria-label="Single check"
              className={() => navItemClass('/verifier/verify')}
              onClick={onCloseMobile}
            >
              <FileCheck2 className="w-4 h-4 shrink-0" />
              {linkLabel('Single check')}
            </NavLink>
            <NavLink
              to="/verifier/batch"
              title="Batch check"
              aria-label="Batch check"
              className={() => navItemClass('/verifier/batch')}
              onClick={onCloseMobile}
            >
              <Layers className="w-4 h-4 shrink-0" />
              {linkLabel('Batch check')}
            </NavLink>
            <NavLink
              to="/verifier/anchor"
              title="Anchor lookup"
              aria-label="Anchor lookup"
              className={() => navItemClass('/verifier/anchor')}
              onClick={onCloseMobile}
            >
              <Search className="w-4 h-4 shrink-0" />
              {linkLabel('Anchor lookup')}
            </NavLink>
            <NavLink
              to="/verifier/history"
              title="Past checks"
              aria-label="Past checks"
              className={() => navItemClass('/verifier/history')}
              onClick={onCloseMobile}
            >
              <History className="w-4 h-4 shrink-0" />
              {linkLabel('Past checks')}
            </NavLink>
          </div>
        )}
      </div>

      {/* Footer: User profile summary, role badge, and collapse toggle button */}
      <div className="border-t border-border/80 p-2 sm:p-3">
        {user && (
          <div
            className={`flex items-center gap-2.5 rounded-lg bg-muted/40 p-2 mb-2 ${
              isCollapsed ? 'justify-center p-1.5' : ''
            }`}
            title={`${user.fullName} (${user.role})`}
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-xs shrink-0">
              {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground truncate">{user.fullName}</p>
                <span className="inline-block text-[10px] font-bold px-1.5 py-0.2 text-primary bg-primary/10 rounded border border-primary/20 uppercase tracking-wider">
                  {user.role}
                </span>
              </div>
            )}
          </div>
        )}

        {!onCloseMobile && (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className={`w-full min-h-[44px] flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
              isCollapsed ? 'px-0' : 'px-3'
            }`}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-4 h-4 shrink-0" />
            ) : (
              <>
                <PanelLeftClose className="w-4 h-4 shrink-0" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        )}
      </div>
    </aside>
  );
};
