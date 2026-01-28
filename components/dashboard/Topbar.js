"use client";

import React from "react";
import { Search, Bell, Moon, Sun, User } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export default function Topbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-20 glass-dark border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center flex-1">
        <div className="relative w-96 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent-blue transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Search transactions, bills, or help..."
            className="w-full bg-slate-900/50 border border-slate-700/50 text-white pl-12 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="relative p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all">
          <Bell size={20} />
          <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
        </button>

        <div className="h-8 w-px bg-slate-800 mx-2"></div>

        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">Algifahri Tri</p>
            <p className="text-xs text-slate-500">Premium Member</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-accent-blue overflow-hidden">
            <div className="w-full h-full bg-linear-to-br from-accent-blue/40 to-indigo-600/40 flex items-center justify-center">
              <User size={20} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
