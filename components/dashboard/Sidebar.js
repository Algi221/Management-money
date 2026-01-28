"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PieChart,
  Settings,
  LogOut,
  TrendingDown,
  TrendingUp,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  {
    icon: ArrowLeftRight,
    label: "Transactions",
    href: "/dashboard/transactions",
  },
  { icon: Wallet, label: "Accounts", href: "/dashboard/accounts" },
  { icon: PieChart, label: "Budgets", href: "/dashboard/budgets" },
  { icon: CreditCard, label: "My Cards", href: "/dashboard/cards" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen glass-dark border-r border-slate-800 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-8 pb-4">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-blue flex items-center justify-center text-white shadow-lg shadow-accent-blue/20">
            <TrendingUp size={24} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            Vesta Finance
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive
                  ? "bg-accent-blue text-white shadow-lg shadow-accent-blue/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white",
              )}
            >
              <item.icon
                size={20}
                className={cn(
                  "transition-colors",
                  isActive
                    ? "text-white"
                    : "text-slate-500 group-hover:text-accent-blue",
                )}
              />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 mb-4">
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">
            Pro Plan
          </p>
          <p className="text-sm text-slate-300 mb-3">
            Upgrade for unlimited accounts & AI insights.
          </p>
          <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-all">
            Upgrade Now
          </button>
        </div>

        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </Link>
      </div>
    </aside>
  );
}
