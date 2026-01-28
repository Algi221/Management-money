"use client";

import React from "react";
import {
  User,
  Lock,
  Bell,
  Shield,
  Globe,
  CreditCard,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

const settingsGroups = [
  {
    title: "Account Preferences",
    items: [
      {
        icon: User,
        label: "Profile Information",
        desc: "Update your name, email and avatar",
        color: "text-blue-500",
      },
      {
        icon: Globe,
        label: "Language and Region",
        desc: "Change your location and currency",
        color: "text-emerald-500",
      },
    ],
  },
  {
    title: "Security & Privacy",
    items: [
      {
        icon: Lock,
        label: "Password and Auth",
        desc: "Change password and turn on 2FA",
        color: "text-amber-500",
      },
      {
        icon: Shield,
        label: "Security Settings",
        desc: "Manage active sessions and devices",
        color: "text-rose-500",
      },
    ],
  },
  {
    title: "Notifications",
    items: [
      {
        icon: Bell,
        label: "Alerts & Push",
        desc: "Manage transaction and budget alerts",
        color: "text-indigo-500",
      },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-10 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Settings
        </h1>
        <p className="text-slate-400 mt-1">
          Configure your account and application preferences.
        </p>
      </div>

      <div className="space-y-8">
        {settingsGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest ml-1">
              {group.title}
            </h3>
            <div className="glass-dark rounded-3xl border border-slate-800 overflow-hidden divide-y divide-slate-800/50">
              {group.items.map((item) => (
                <button
                  key={item.label}
                  className="w-full text-left p-6 hover:bg-slate-800/50 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-5">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center ${item.color}`}
                    >
                      <item.icon size={22} />
                    </div>
                    <div>
                      <p className="text-white font-bold">{item.label}</p>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight
                    size={20}
                    className="text-slate-600 group-hover:text-white transition-colors"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-8 rounded-3xl bg-rose-500/5 border border-rose-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-rose-500 font-bold text-lg">Danger Zone</h4>
          <p className="text-slate-500 text-sm">
            Once you delete your account, there is no going back. Please be
            certain.
          </p>
        </div>
        <button className="px-6 py-3 rounded-xl bg-rose-500 text-white font-bold hover:bg-rose-600 transition-all">
          Delete Account
        </button>
      </div>
    </div>
  );
}
