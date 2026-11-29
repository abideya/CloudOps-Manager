
"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Server,
  Activity,
  AlertTriangle,
  Bell,
  Settings,
  Cloud,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  CircleUserRound,
  LogOut,
} from "lucide-react";
import { useTheme } from "@/components/themeProvider";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Infrastructure", icon: Server },
  { name: "Monitoring", icon: Activity },
  { name: "Incidents", icon: AlertTriangle },
  { name: "Alerts", icon: Bell },
];

export function Sidebar() {
  const [activePage, setActivePage] = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-white/10 bg-[var(--sidebar)] text-[var(--sidebar-text)] transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Cloud size={23} />
          </div>

          {!collapsed && (
            <div className="whitespace-nowrap">
              <h1 className="text-sm font-bold text-white">
                CloudOps
              </h1>
              <p className="text-xs text-slate-400">
                Manager Platform
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Toggle sidebar"
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>

      <div className="px-4 pt-7">
        {!collapsed && (
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>
        )}

        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActivePage(item.name)}
                title={collapsed ? item.name : undefined}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                    : "text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {!collapsed && <span>{item.name}</span>}
                {!collapsed && item.name === "Alerts" && (
                  <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    3
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto space-y-2 border-t border-white/10 p-4">
        <button
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
          title={collapsed ? "Change theme" : undefined}
        >
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          {!collapsed && (
            <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
          )}
        </button>

        <button
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </button>

        <div className="flex items-center gap-3 border-t border-white/10 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-300">
            <CircleUserRound size={21} />
          </div>

          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  Administrator
                </p>
                <p className="text-xs text-slate-500">Cloud Engineer</p>
              </div>
              <LogOut size={17} className="text-slate-500" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
