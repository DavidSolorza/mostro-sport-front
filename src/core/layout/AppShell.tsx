import React from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Trophy, LogOut, ShieldAlert, X, Bell } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { NAV_ITEMS } from './navItems';

export const AppShell: React.FC = () => {
  const { session, logout, forbiddenBanner, clearForbiddenBanner } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async (): Promise<void> => {
    await logout();
    navigate('/login');
  };

  const currentSection =
    NAV_ITEMS.flatMap((g) => g.items).find(
      (i) => location.pathname === i.to || location.pathname.startsWith(`${i.to}/`)
    )?.label || 'Panel Principal';

  return (
    <div className="min-h-screen flex bg-transparent text-slate-100">
      <aside className="w-64 bg-[#070d1b]/95 backdrop-blur-xl text-slate-300 flex flex-col justify-between shrink-0 border-r border-slate-800/80">
        <div className="overflow-y-auto">
          <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800/80">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm text-white tracking-wider uppercase">
                Mostro <span className="text-cyan-400">Sport</span>
              </h1>
              <p className="text-[11px] text-slate-400">Plataforma Deportiva</p>
            </div>
          </div>

          <nav className="p-3 space-y-4">
            {NAV_ITEMS.map((section) => (
              <div key={section.group} className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  {section.group}
                </p>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/5 text-cyan-300 border-l-2 border-cyan-400 shadow-[0_0_18px_rgba(6,182,212,0.12)] font-semibold'
                            : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100 border-l-2 border-transparent'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800/80 bg-[#050914]/80">
          <div className="mb-3 flex items-center gap-3 px-1">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-cyan-500/40 flex items-center justify-center text-xs font-bold text-cyan-300">
              {session?.email ? session.email[0].toUpperCase() : 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{session?.email || 'Usuario'}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-[10px] text-slate-400 truncate">En linea · {session?.authProvider || 'LOCAL'}</p>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-300 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Cerrar Sesion</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-[#070d1b]/80 backdrop-blur-md border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-slate-500">Mostro Sport</span>
            <span className="text-slate-600">/</span>
            <span className="font-semibold text-cyan-300">{currentSection}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
              Temporada 2026
            </span>
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-300 hover:border-cyan-500/40 transition-colors"
            >
              <Bell className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden md:inline truncate max-w-[160px]">{session?.email}</span>
            </button>
          </div>
        </header>

        {forbiddenBanner && (
          <div className="bg-rose-950/90 border-b border-rose-500/40 text-rose-200 px-6 py-2.5 flex items-center justify-between text-xs font-medium">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-rose-400" />
              <span>{forbiddenBanner}</span>
            </div>
            <button type="button" onClick={clearForbiddenBanner} className="hover:opacity-75">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <main className="flex-1 p-5 md:p-7 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
