"use client";

import { motion } from "framer-motion";
import { profile, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm font-mono text-violet-400 mb-3 tracking-widest uppercase">
            01 · About
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Who I am.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3 space-y-5 text-lg text-slate-300 leading-relaxed"
          >
            <p>{profile.summary}</p>
            <p className="text-slate-400">
              I love taking ambiguous business problems and shipping them as
              reliable, well-instrumented data products — whether that&apos;s a
              Lakehouse pipeline moving millions of rows, a Power BI semantic
              model used by execs, or a multi-agent AI system that quietly
              removes hours of grunt work.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass glass-hover rounded-2xl p-5 relative overflow-hidden"
              >
                <div
                  className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${s.accent} opacity-0 hover:opacity-10 transition-opacity pointer-events-none`}
                />
                <div
                  className={`text-3xl sm:text-4xl font-bold bg-gradient-to-br ${s.accent} bg-clip-text text-transparent`}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-slate-400 leading-snug">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
