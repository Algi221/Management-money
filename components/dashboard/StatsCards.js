"use client";

import React from "react";
import { TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    label: "Total Balance",
    value: "$42,500.00",
    change: "+12.5%",
    trend: "up",
    icon: Wallet,
    color: "bg-blue-500",
  },
  {
    label: "Monthly Income",
    value: "$8,400.00",
    change: "+8.2%",
    trend: "up",
    icon: TrendingUp,
    color: "bg-emerald-500",
  },
  {
    label: "Monthly Expense",
    value: "$3,200.00",
    change: "-4.1%",
    trend: "down",
    icon: TrendingDown,
    color: "bg-rose-500",
  },
  {
    label: "Yearly Savings",
    value: "$15,800.00",
    change: "+15.3%",
    trend: "up",
    icon: Target,
    color: "bg-amber-500",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="p-6 rounded-3xl glass-dark border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all group"
        >
          <div className="flex justify-between items-start mb-4">
            <div
              className={`w-12 h-12 rounded-2xl ${stat.color}/20 flex items-center justify-center text-${stat.color.split("-")[1]}-500`}
            >
              <stat.icon size={24} />
            </div>
            <div
              className={`px-2 py-1 rounded-lg text-xs font-bold ${
                stat.trend === "up"
                  ? "text-emerald-500 bg-emerald-500/10"
                  : "text-rose-500 bg-rose-500/10"
              }`}
            >
              {stat.change}
            </div>
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium mb-1">
              {stat.label}
            </p>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {stat.value}
            </h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
