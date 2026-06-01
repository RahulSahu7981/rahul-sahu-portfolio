"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-28 pb-20 px-6"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-slate-300 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          {profile.status}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[1.05]"
        >
          <span className="block text-slate-100">Hi, I&apos;m</span>
          <span className="block text-gradient mt-2">{profile.name}.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-300"
        >
          <span className="inline-flex items-center gap-2 text-lg font-medium">
            <Sparkles className="h-5 w-5 text-violet-400" />
            {profile.title}
          </span>
          <span className="hidden sm:inline text-slate-600">·</span>
          <span className="text-lg text-slate-400">{profile.subtitle}</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg sm:text-xl text-slate-400 leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 inline-flex items-center gap-2 text-sm text-slate-500"
        >
          <MapPin className="h-4 w-4" />
          {profile.location}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-slate-950 font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all hover:scale-[1.03]"
          >
            View My Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass glass-hover text-slate-100 font-medium"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-slate-300 hover:text-white transition-colors"
          >
            <Mail className="h-4 w-4" />
            Contact
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-12 flex items-center gap-3"
        >
          {[
            { icon: LinkedinIcon, href: profile.links.linkedin, label: "LinkedIn" },
            { icon: GithubIcon, href: profile.links.github, label: "GitHub" },
            { icon: LeetcodeIcon, href: profile.links.leetcode, label: "LeetCode" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex items-center justify-center h-11 w-11 rounded-full glass glass-hover text-slate-300 hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>
        </div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="order-1 lg:order-2 relative mx-auto lg:mx-0"
        >
          {/* Glow halo */}
          <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-violet-500/40 via-fuchsia-500/30 to-cyan-500/40 blur-3xl opacity-70" />
          {/* Spinning gradient ring */}
          <div className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#d946ef,#22d3ee,#34d399,#8b5cf6)] animate-[spin_8s_linear_infinite] opacity-90" />
          <div className="relative h-56 w-56 sm:h-64 sm:w-64 lg:h-80 lg:w-80 rounded-full overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-violet-500/30">
            <Image
              src={profile.image}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 320px, 256px"
              className="object-cover"
            />
          </div>
          {/* Floating tag */}
          <div className="absolute -bottom-3 -right-3 sm:-right-4 px-3 py-1.5 rounded-full glass text-xs font-medium text-slate-200 backdrop-blur-xl">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-600 text-xs tracking-widest uppercase">
        Scroll
      </div>
    </section>
  );
}
