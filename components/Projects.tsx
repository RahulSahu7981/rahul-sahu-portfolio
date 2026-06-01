"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-emerald-400 mb-3 tracking-widest uppercase">
            03 · Projects
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Things I&apos;ve built.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative glass rounded-3xl p-7 sm:p-8 overflow-hidden hover:border-white/[0.15] transition-all"
            >
              {/* Gradient halo */}
              <div
                aria-hidden
                className={`absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity duration-500`}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {p.period}
                  </div>
                  <div
                    className={`inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br ${p.accent} text-slate-950`}
                  >
                    <Sparkles className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 leading-tight">
                  {p.title}
                </h3>
                <p
                  className={`mt-1 text-sm font-medium bg-gradient-to-r ${p.accent} bg-clip-text text-transparent`}
                >
                  {p.subtitle}
                </p>

                <p className="mt-5 text-slate-300 text-[15px] leading-relaxed">
                  {p.description}
                </p>

                {/* Impact list */}
                <ul className="mt-6 space-y-2">
                  {p.impact.map((m, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <ArrowUpRight
                        className={`mt-0.5 h-4 w-4 shrink-0 bg-gradient-to-br ${p.accent} bg-clip-text text-transparent`}
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
