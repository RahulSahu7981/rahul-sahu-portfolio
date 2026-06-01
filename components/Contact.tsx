"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/lib/data";

const items = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    accent: "from-violet-500 to-fuchsia-500",
    big: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/rahul-sahu",
    href: profile.links.linkedin,
    accent: "from-cyan-500 to-blue-500",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/RahulSahu7981",
    href: profile.links.github,
    accent: "from-slate-400 to-slate-600",
  },
  {
    icon: LeetcodeIcon,
    label: "LeetCode",
    value: "leetcode.com/rs7981",
    href: profile.links.leetcode,
    accent: "from-amber-500 to-orange-500",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-mono text-violet-400 mb-3 tracking-widest uppercase">
            06 · Contact
          </p>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Let&apos;s <span className="text-gradient">build</span> something.
          </h2>
          <p className="mt-5 text-lg text-slate-400 max-w-2xl mx-auto">
            I&apos;m open to Data Analyst / Data Engineer roles, freelance
            projects, and interesting collaborations. The fastest way to reach
            me is email.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[160px]">
          {items.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group relative glass glass-hover rounded-3xl p-6 overflow-hidden ${
                item.big ? "sm:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div
                aria-hidden
                className={`absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${item.accent} opacity-20 blur-3xl group-hover:opacity-50 transition-opacity duration-500`}
              />
              <div className="relative h-full flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-slate-950`}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 mb-1.5">
                    {item.label}
                  </div>
                  <div
                    className={`font-semibold text-slate-100 break-all ${
                      item.big ? "text-2xl sm:text-3xl" : "text-base"
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js,
            Tailwind &amp; Framer Motion.
          </p>
          <p className="font-mono text-xs">
            Designed &amp; shipped from {profile.location}.
          </p>
        </div>
      </div>
    </section>
  );
}
