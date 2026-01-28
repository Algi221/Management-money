"use client";

import React from "react";
import {
  Plus,
  ExternalLink,
  RefreshCcw,
  Wallet,
  Building2,
  Bitcoin,
} from "lucide-react";
import { motion } from "framer-motion";

const accounts = [
  {
    id: 1,
    bank: "Chase Bank",
    type: "Checking Account",
    balance: "5,840.00",
    number: "....4432",
    icon: Building2,
    color: "text-blue-500",
  },
  {
    id: 2,
    bank: "Goldman Sachs",
    type: "Savings Account",
    balance: "24,500.20",
    number: "....8812",
    icon: Wallet,
    color: "text-emerald-500",
  },
  {
    id: 3,
    bank: "Coinbase",
    type: "Crypto Wallet",
    balance: "12,160.80",
    number: "0x4f...a231",
    icon: Bitcoin,
    color: "text-amber-500",
  },
];

export default function AccountsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Connected Accounts
          </h1>
          <p className="text-slate-400 mt-1">
            Manage your linked banks and digital wallets.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-blue text-white font-medium hover:bg-accent-blue-hover transition-all">
          <Plus size={18} />
          Link Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((acc, index) => (
          <motion.div
            key={acc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-[2.5rem] glass-dark border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all group"
          >
            <div className="flex justify-between items-start mb-12">
              <div
                className={`w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center ${acc.color}`}
              >
                <acc.icon size={28} />
              </div>
              <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                <RefreshCcw size={18} />
              </button>
            </div>

            <div>
              <p className="text-slate-500 text-sm font-semibold">{acc.type}</p>
              <h3 className="text-2xl font-bold text-white mt-1">{acc.bank}</h3>
              <p className="text-slate-500 text-xs mt-1 font-mono">
                {acc.number}
              </p>

              <div className="mt-8 flex items-end justify-between">
                <div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                    Balance
                  </p>
                  <p className="text-2xl font-black text-white">
                    ${acc.balance}
                  </p>
                </div>
                <button className="flex items-center gap-1.5 text-accent-blue font-bold text-sm hover:underline">
                  View <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        <button className="p-8 rounded-[2.5rem] border-2 border-dashed border-slate-800 hover:border-slate-700 hover:bg-slate-800/10 transition-all flex flex-col items-center justify-center gap-4 group">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-500 group-hover:text-white transition-colors">
            <Plus size={32} />
          </div>
          <span className="text-slate-500 font-bold group-hover:text-white transition-colors">
            Connect New Bank
          </span>
        </button>
      </div>
    </div>
  );
}
