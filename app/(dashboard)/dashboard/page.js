"use client";

import React from "react";
import StatsCards from "@/components/dashboard/StatsCards";
import OverviewChart from "@/components/dashboard/OverviewChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import { Plus, Download } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-400 mt-1">
            Showing your financial performance for May 2024
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/50 text-white font-medium hover:bg-slate-800 transition-all">
            <Download size={18} />
            Export Report
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-blue text-white font-medium hover:bg-accent-blue-hover shadow-lg shadow-accent-blue/20 transition-all active:scale-[0.98]">
            <Plus size={18} />
            Add Transaction
          </button>
        </div>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <OverviewChart />
        </div>
        <div className="lg:col-span-1">
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
}
