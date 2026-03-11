"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import {
  X,
  XCircle,
  Check,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const painPoints = [
  "AI agents can't read your Shopify store",
  "ChatGPT can't add to cart for your customers",
  "Your products are invisible to Claude",
  "Browser AI skips right past your website",
];

const benefits = [
  "Claude searches your catalog natively",
  "ChatGPT completes purchases in your store",
  "Google AI Mode recommends your listings",
  "Browser AI agents transact on your site",
];

interface StatCardProps {
  value: string;
  suffix?: string;
  description: string;
}

function StatCard({ value, suffix, description }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    // Parse the numeric part of the value
    const numericValue = parseFloat(value);

    if (isNaN(numericValue)) {
      // For non-numeric values like "1 in 4", just set directly
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, numericValue, {
      duration: 1.5,
      ease: "easeOut" as const,
      onUpdate(latest) {
        if (value.includes(".")) {
          setDisplayValue(latest.toFixed(1));
        } else {
          setDisplayValue(Math.round(latest).toString());
        }
      },
    });

    return () => {
      controls.stop();
    };
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      className="glass-card rounded-2xl p-6 md:p-8 text-center flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-3 py-0.5 text-xs font-medium text-primary">
        Projected 2026
      </span>
      <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
        {displayValue}
        {suffix}
      </span>
      <p className="text-text-secondary text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default function ProblemSection() {
  return (
    <section id="problem" className="py-24 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Headline */}
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          The web is being re-indexed.{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            By AI agents.
          </span>
        </motion.h2>

        {/* Before / VS / After grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {/* Before AgentPort */}
          <motion.div
            className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 md:p-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500/10">
                <X className="w-4 h-4 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-red-400">
                Before AgentPort
              </h3>
            </div>
            <ul className="space-y-4">
              {painPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-400/70 mt-0.5 shrink-0" />
                  <span className="text-sm text-text-secondary leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Center divider */}
          <motion.div
            className="flex flex-col items-center justify-center gap-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Vertical gradient line (hidden on mobile) */}
            <div className="hidden md:block w-px h-16 bg-gradient-to-b from-red-500 to-transparent" />

            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl font-bold text-text-muted">VS</span>
              <div className="flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-text-muted" />
                <span className="text-sm font-semibold bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
                  AgentPort
                </span>
              </div>
            </div>

            {/* Vertical gradient line (hidden on mobile) */}
            <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent to-green-500" />
          </motion.div>

          {/* After AgentPort */}
          <motion.div
            className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 md:p-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500/10">
                <Check className="w-4 h-4 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-green-400">
                After AgentPort
              </h3>
            </div>
            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400/70 mt-0.5 shrink-0" />
                  <span className="text-sm text-text-secondary leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            value="68"
            suffix="%"
            description="of product searches now start in AI chatbots, not Google."
          />
          <StatCard
            value="1 in 4"
            description="e-commerce transactions will be AI-agent initiated."
          />
          <StatCard
            value="0.2"
            suffix="%"
            description="of websites have any MCP support today."
          />
        </div>
      </div>
    </section>
  );
}
