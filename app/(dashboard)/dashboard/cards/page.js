"use client";

import React from "react";
import { Plus, MoreVertical, CreditCard as CardIcon, Wifi } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    id: 1,
    type: "VISA",
    number: "**** **** **** 4582",
    holder: "ALGIFAHRI TRI",
    expiry: "12/26",
    balance: "12,450.00",
    gradient: "from-blue-600 to-indigo-700",
    isPrimary: true,
  },
  {
    id: 2,
    type: "MASTERCARD",
    number: "**** **** **** 8891",
    holder: "ALGIFAHRI TRI",
    expiry: "08/25",
    balance: "3,120.50",
    gradient: "from-slate-700 to-slate-900 border border-slate-700",
    isPrimary: false,
  },
];

export default function CardsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            My Cards
          </h1>
          <p className="text-slate-400 mt-1">
            Manage your virtual and physical cards.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-blue text-white font-medium hover:bg-accent-blue-hover transition-all">
          <Plus size={18} />
          Add New Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Your Cards</h3>
          <div className="space-y-6">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative h-64 rounded-[2rem] p-8 flex flex-col justify-between overflow-hidden shadow-2xl bg-gradient-to-br ${card.gradient}`}
              >
                <div className="absolute top-0 right-0 p-8">
                  <Wifi className="text-white/40 rotate-90" size={24} />
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-1">
                      Available Balance
                    </p>
                    <h2 className="text-3xl font-bold text-white tracking-tight">
                      ${card.balance}
                    </h2>
                  </div>
                  <div className="text-white font-black italic text-xl italic">
                    {card.type}
                  </div>
                </div>

                <div>
                  <div className="flex gap-4 mb-4">
                    <div className="w-12 h-8 rounded-md bg-amber-400/80" />
                    <div className="w-10 h-8 rounded-md bg-white/10" />
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-white text-lg font-medium tracking-[0.15em] mb-2">
                        {card.number}
                      </p>
                      <div className="flex gap-8">
                        <div>
                          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">
                            Card Holder
                          </p>
                          <p className="text-white text-sm font-semibold">
                            {card.holder}
                          </p>
                        </div>
                        <div>
                          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">
                            Expires
                          </p>
                          <p className="text-white text-sm font-semibold">
                            {card.expiry}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Card Settings</h3>
          <div className="glass-dark rounded-3xl border border-slate-800 p-8 space-y-6">
            {[
              {
                label: "Contactless Payments",
                desc: "Pay without swiping your card",
                enabled: true,
              },
              {
                label: "Online Transactions",
                desc: "Allow purchases on web and apps",
                enabled: true,
              },
              {
                label: "International Use",
                desc: "Use your card while traveling",
                enabled: false,
              },
              {
                label: "ATM Withdrawals",
                desc: "Monthly limit of $5,000",
                enabled: true,
              },
            ].map((setting, i) => (
              <div
                key={i}
                className="flex items-center justify-between pb-6 border-b border-slate-800 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-white font-semibold">{setting.label}</p>
                  <p className="text-slate-500 text-sm">{setting.desc}</p>
                </div>
                <div
                  className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${setting.enabled ? "bg-accent-blue" : "bg-slate-700"}`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${setting.enabled ? "left-7" : "left-1"}`}
                  />
                </div>
              </div>
            ))}

            <button className="w-full py-4 rounded-2xl bg-rose-500/10 text-rose-500 font-bold hover:bg-rose-500 hover:text-white transition-all">
              Freeze Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
