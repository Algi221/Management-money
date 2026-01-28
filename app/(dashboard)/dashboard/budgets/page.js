"use client";

import React from "react";
import { motion } from "framer-motion";
import { PieChart, TrendingUp, DollarSign } from "lucide-react";

const budgets = [
  { name: "Entertainment", Spent: 450, Limit: 600, color: "bg-blue-500" },
  { name: "Groceries", Spent: 800, Limit: 1000, color: "bg-emerald-500" },
  { name: "Rent & Utilities", Spent: 2100, Limit: 2200, color: "bg-amber-500" },
  { name: "Savings", Spent: 1500, Limit: 2000, color: "bg-indigo-500" },
];

export default function BudgetsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Budgets
        </h1>
        <p className="text-slate-400 mt-1">
          Manage and track your monthly spending limits
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {budgets.map((budget, index) => (
          <motion.div
            key={budget.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-3xl glass-dark border border-slate-800"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl ${budget.color}/20 flex items-center justify-center text-${budget.color.split("-")[1]}-500`}
                >
                  <PieChart size={20} />
                </div>
                <h3 className="text-lg font-bold text-white">{budget.name}</h3>
              </div>
              <span className="text-slate-400 text-sm font-medium">
                ${budget.Spent} / ${budget.Limit}
              </span>
            </div>

            <div className="relative w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(budget.Spent / budget.Limit) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`absolute top-0 left-0 h-full ${budget.color} rounded-full`}
              />
            </div>

            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider">
              <span className="text-slate-500">Remaining</span>
              <span
                className={`${budget.Limit - budget.Spent < 100 ? "text-rose-500" : "text-emerald-500"}`}
              >
                ${budget.Limit - budget.Spent} Left
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
