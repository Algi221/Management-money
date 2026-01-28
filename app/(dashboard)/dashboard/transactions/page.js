"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { motion } from "framer-motion";

const transactions = [
  {
    id: 1,
    name: "Spotify Premium",
    category: "Subscription",
    date: "May 20, 2024",
    amount: -15.0,
    status: "Completed",
  },
  {
    id: 2,
    name: "Salary Deposit",
    category: "Income",
    date: "May 18, 2024",
    amount: 4500.0,
    status: "Completed",
  },
  {
    id: 3,
    name: "Steam Store",
    category: "Gaming",
    date: "May 15, 2024",
    amount: -59.99,
    status: "Pending",
  },
  {
    id: 4,
    name: "Amazon Purchase",
    category: "Shopping",
    date: "May 14, 2024",
    amount: -120.5,
    status: "Completed",
  },
  {
    id: 5,
    name: "Uber Ride",
    category: "Transport",
    date: "May 12, 2024",
    amount: -22.0,
    status: "Completed",
  },
  {
    id: 6,
    name: "Freelance Project",
    category: "Income",
    date: "May 10, 2024",
    amount: 850.0,
    status: "Completed",
  },
  {
    id: 7,
    name: "Netflix Monthly",
    category: "Subscription",
    date: "May 08, 2024",
    amount: -18.0,
    status: "Completed",
  },
  {
    id: 8,
    name: "McDonalds",
    category: "Food",
    date: "May 05, 2024",
    amount: -12.4,
    status: "Completed",
  },
];

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Transactions
          </h1>
          <p className="text-slate-400 mt-1">
            Monitor and manage all your financial activities.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-blue text-white font-medium hover:bg-accent-blue-hover transition-all">
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="glass-dark rounded-3xl border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search by name, category..."
              className="w-full bg-slate-900/50 border border-slate-700 text-white pl-12 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition-all">
              <Filter size={18} />
              Filters
            </button>
            <select className="flex-1 md:flex-none bg-slate-900 border border-slate-700 text-slate-300 px-4 py-2.5 rounded-xl focus:outline-none transition-all cursor-pointer">
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>Year to Date</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {transactions.map((tx, index) => (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.amount > 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}
                      >
                        {tx.amount > 0 ? (
                          <ArrowDownLeft size={16} />
                        ) : (
                          <ArrowUpRight size={16} />
                        )}
                      </div>
                      <span className="text-white font-medium">{tx.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">
                    {tx.category}
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">
                    {tx.date}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-bold ${tx.amount > 0 ? "text-emerald-500" : "text-white"}`}
                    >
                      {tx.amount > 0 ? "+" : ""}$
                      {Math.abs(tx.amount).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                        tx.status === "Completed"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-amber-500/10 text-amber-500"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-500 hover:text-white transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-slate-800 flex items-center justify-between">
          <p className="text-slate-500 text-sm">
            Showing 1-8 of 124 transactions
          </p>
          <div className="flex items-center gap-2">
            <button
              className="p-2 rounded-lg border border-slate-700 text-slate-400 disabled:opacity-50"
              disabled
            >
              <ChevronLeft size={18} />
            </button>
            <button className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
