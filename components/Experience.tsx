"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/lib/data";

function formatBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong
        key={i}
        className="text-slate-100 font-semibold bg-gradient-to-r from-violet-400/10 to-cyan-400/10 px-1 rounded"
      >
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-cyan-400 mb-3 tracking-widest uppercase">
            02 · Experience
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Where I&apos;ve shipped.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            aria-hidden
            className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/0 via-cyan-500/40 to-emerald-500/0"
          />

          <div className="space-y-12">
            {experience.map((job, idx) => {
              const right = idx % 2 === 1;
              return (
                <motion.div
                  key={`${job.company}-${job.period}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row ${
                    right ? "sm:flex-row-reverse" : ""
                  } gap-6 sm:gap-10 items-start`}
                >
                  {/* Dot */}
                  <div
                    aria-hidden
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 h-3 w-3 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 ring-4 ring-slate-950"
                  />

                  {/* Spacer for one side */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Card */}
                  <div className="pl-12 sm:pl-0 sm:w-1/2">
                    <article className="glass glass-hover rounded-2xl p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                            <Briefcase className="h-3.5 w-3.5" />
                            {job.period}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-tight">
                            {job.role}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
                            <span className="text-violet-300 font-medium">
                              {job.company}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-3">
                        {job.bullets.map((b, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-sm text-slate-300 leading-relaxed"
                          >
                            <span
                              aria-hidden
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400"
                            />
                            <span>{formatBold(b)}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
