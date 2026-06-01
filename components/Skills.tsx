"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  Cloud,
  Code2,
  BarChart3,
  Sparkles,
  GitBranch,
  Database,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-amber-400 mb-3 tracking-widest uppercase">
            04 · Skills
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            What I work with.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, idx) => {
            const Icon = ICONS[group.icon] ?? Sparkles;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="glass glass-hover rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/[0.06]">
                    <Icon className="h-5 w-5 text-violet-300" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-100">
                    {group.category}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1.5 text-sm rounded-full bg-white/[0.04] border border-white/[0.06] text-slate-300 hover:border-violet-500/30 hover:text-white transition-colors"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
