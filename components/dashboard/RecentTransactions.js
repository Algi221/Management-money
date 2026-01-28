"use client";

import React from "react";
import {
  ShoppingBag,
  Coffee,
  Zap,
  Car,
  MoreVertical,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

const transactions = [
  {
    id: 1,
    name: "Apple Store",
    category: "Gadgets",
    amount: -1299.0,
    date: "May 12, 2024",
    icon: ShoppingBag,
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "Starbucks Coffee",
    category: "Food & Drink",
    amount: -15.5,
    date: "May 11, 2024",
    icon: Coffee,
    color: "bg-emerald-500",
  },
  {
    id: 3,
    name: "Electric Bill",
    category: "Utilities",
    amount: -142.0,
    date: "May 10, 2024",
    icon: Zap,
    color: "bg-amber-500",
  },
  {
    id: 4,
    name: "Uber Terminal",
    category: "Transportation",
    amount: -32.4,
    date: "May 09, 2024",
    icon: Car,
    color: "bg-indigo-500",
  },
];

export default function RecentTransactions() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-8 rounded-3xl glass-dark border border-slate-800"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Recent Transactions
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Your latest spending activities
          </p>
        </div>
        <button className="text-accent-blue hover:text-white font-medium text-sm flex items-center gap-1 transition-colors">
          View All <ChevronRight size={16} />
        </button>
      </div>

      <div className="space-y-4">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-800/50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl ${tx.color}/10 flex items-center justify-center text-${tx.color.split("-")[1]}-500`}
              >
                <tx.icon size={20} />
              </div>
              <div>
                <p className="text-white font-semibold">{tx.name}</p>
                <p className="text-slate-500 text-xs">
                  {tx.category} • {tx.date}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`font-bold ${tx.amount < 0 ? "text-white" : "text-emerald-500"}`}
              >
                {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
              </span>
              <button className="p-2 text-slate-500 hover:text-white transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
