"use client";

import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { certifications, education } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-fuchsia-400 mb-3 tracking-widest uppercase">
            05 · Credentials
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Certifications &amp; Education.
          </h2>
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {certifications.map((c, idx) => (
            <motion.a
              key={c.code}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group glass glass-hover rounded-2xl p-6 relative overflow-hidden"
            >
              <div
                aria-hidden
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <div className="relative flex items-start justify-between gap-3 mb-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 text-slate-950">
                  <Award className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
              </div>
              <div className="relative">
                <div className="text-xs font-mono text-cyan-400 tracking-wider mb-2">
                  {c.code}
                </div>
                <h3 className="text-base font-semibold text-slate-100 leading-snug">
                  {c.name}
                </h3>
                <p className="mt-2 text-xs text-slate-500">{c.issuer}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
            <div>
              <p className="text-xs font-mono text-emerald-400 tracking-wider mb-2">
                EDUCATION
              </p>
              <h3 className="text-xl font-semibold text-slate-100">
                {education.degree}
              </h3>
              <p className="text-violet-300 font-medium mt-1">
                {education.institution}
              </p>
              <p className="text-sm text-slate-400 mt-1">
                {education.location} · {education.period}
              </p>
            </div>
            <div className="inline-flex items-center self-start px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-white/[0.08] text-sm font-medium text-slate-100">
              {education.highlight}
            </div>
          </div>
          <div className="mt-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1.5 text-xs rounded-full bg-white/[0.04] border border-white/[0.06] text-slate-300"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
