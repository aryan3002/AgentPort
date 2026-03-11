"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Play } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Terminal animation data                                                    */
/* -------------------------------------------------------------------------- */

interface TerminalLine {
  text: string;
  color?: string; // tailwind text color class
  delay: number; // ms to wait before showing this line
}

const terminalSequence: TerminalLine[] = [
  { text: "$ curl https://agentport.dev/api/acme-shoes/mcp", color: "text-cyan-400", delay: 0 },
  { text: "", delay: 600 },
  { text: "{", color: "text-text-secondary", delay: 200 },
  { text: '  "server": "acme-shoes.agentport.dev",', color: "text-green-400", delay: 120 },
  { text: '  "tools": 12,', color: "text-green-400", delay: 120 },
  { text: '  "status": "live"', color: "text-green-400", delay: 120 },
  { text: "}", color: "text-text-secondary", delay: 120 },
  { text: "", delay: 800 },
  {
    text: '> "Find me apartments under ₹25,000 in Koramangala"',
    color: "text-violet-400",
    delay: 0,
  },
  { text: "", delay: 600 },
  { text: "◆ Calling search_properties ...", color: "text-cyan-400", delay: 400 },
  { text: "  → Found 14 results", color: "text-text-secondary", delay: 500 },
  { text: "◆ Calling get_property_details ...", color: "text-cyan-400", delay: 400 },
  { text: "  → 3 match criteria", color: "text-text-secondary", delay: 400 },
  { text: "◆ Calling compare_properties ...", color: "text-cyan-400", delay: 400 },
  { text: '  → Best match: "Sunny 1BHK, ₹22,000/mo"', color: "text-success", delay: 500 },
];

/* -------------------------------------------------------------------------- */
/*  Terminal component                                                         */
/* -------------------------------------------------------------------------- */

function TerminalAnimation() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [typedChars, setTypedChars] = useState<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const typingRef = useRef<NodeJS.Timeout | null>(null);

  const reset = useCallback(() => {
    setVisibleLines(0);
    setTypedChars(0);
  }, []);

  // Line-by-line reveal with per-character typewriter on the first command line
  useEffect(() => {
    if (visibleLines >= terminalSequence.length) {
      // loop after a pause
      timeoutRef.current = setTimeout(reset, 3000);
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }

    const line = terminalSequence[visibleLines];

    // Typewriter for lines that start with "$" or ">"
    const shouldType = line.text.startsWith("$") || line.text.startsWith(">");

    if (shouldType && typedChars < line.text.length) {
      const speed = 28 + Math.random() * 18;
      typingRef.current = setTimeout(() => {
        setTypedChars((c) => c + 1);
      }, speed);
      return () => {
        if (typingRef.current) clearTimeout(typingRef.current);
      };
    }

    // Move to next line
    const delay = shouldType ? 200 : line.delay;
    timeoutRef.current = setTimeout(() => {
      setVisibleLines((v) => v + 1);
      setTypedChars(0);
    }, delay);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [visibleLines, typedChars, reset]);

  return (
    <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161B22] border-b border-white/5">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs text-text-muted font-mono">terminal</span>
      </div>

      {/* Terminal body */}
      <div className="bg-code-bg p-4 sm:p-5 font-mono text-sm leading-relaxed min-h-[320px] max-h-[400px] overflow-hidden">
        {terminalSequence.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={line.color ?? "text-white"} style={{ minHeight: "1.4em" }}>
            {line.text}
          </div>
        ))}

        {/* Currently typing line */}
        {visibleLines < terminalSequence.length && (() => {
          const currentLine = terminalSequence[visibleLines];
          const shouldType =
            currentLine.text.startsWith("$") || currentLine.text.startsWith(">");
          if (!shouldType || typedChars === 0) return null;
          return (
            <div className={currentLine.color ?? "text-white"} style={{ minHeight: "1.4em" }}>
              {currentLine.text.slice(0, typedChars)}
              <span className="cursor-blink text-white">|</span>
            </div>
          );
        })()}

        {/* Blinking cursor at end */}
        {visibleLines < terminalSequence.length && (() => {
          const currentLine = terminalSequence[visibleLines];
          const shouldType =
            currentLine.text.startsWith("$") || currentLine.text.startsWith(">");
          if (shouldType && typedChars > 0) return null;
          return (
            <span className="cursor-blink text-white">|</span>
          );
        })()}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Trust bar items                                                            */
/* -------------------------------------------------------------------------- */

const trustItems = [
  "SOC 2 compliant",
  "99.9% uptime SLA",
  "Works with Claude & ChatGPT",
  "No code changes needed",
  "Free tier available",
];

/* -------------------------------------------------------------------------- */
/*  Motion variants                                                            */
/* -------------------------------------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const fadeDown = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* -------------------------------------------------------------------------- */
/*  Hero section                                                               */
/* -------------------------------------------------------------------------- */

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Aurora gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="aurora-blob absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.5) 0%, rgba(124,58,237,0) 70%)",
          }}
        />
        <div
          className="aurora-blob absolute top-1/4 right-0 h-[500px] w-[500px] rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(79,70,229,0.5) 0%, rgba(79,70,229,0) 70%)",
            animationDelay: "5s",
          }}
        />
        <div
          className="aurora-blob absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.5) 0%, rgba(6,182,212,0) 70%)",
            animationDelay: "10s",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-0">
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left lg:gap-16">
          {/* Left column — copy */}
          <motion.div
            className="flex-1 lg:max-w-[60%]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeDown} className="mb-6 inline-flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-text-secondary">
                <span aria-hidden="true">&#x1F50C;</span>
                MCP Infrastructure-as-a-Service &mdash; Now in early access
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-[#A0A0A0]"
            >
              Your business.
              <br />
              Agent-native.
              <br />
              In 5 minutes.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg md:text-xl text-text-secondary leading-relaxed"
            >
              Convert your Shopify store, product catalog, or custom API into
              AI&nbsp;agent-ready MCP tools. Works with Claude, ChatGPT, Chrome
              AI, and Google AI&nbsp;Mode.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4"
            >
              <a
                href="#"
                className="inline-flex items-center justify-center px-7 py-3 text-base font-semibold text-white rounded-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/20"
              >
                Get started free
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-text-secondary rounded-full border border-white/10 hover:bg-white/5 hover:text-white transition-colors"
              >
                <Play size={16} className="fill-current" />
                Watch demo
              </a>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2"
            >
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-sm text-text-secondary"
                >
                  <Check size={14} className="text-success shrink-0" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column — terminal */}
          <motion.div
            className="mt-14 w-full max-w-lg lg:mt-0 lg:flex-1 hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >
            <TerminalAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
