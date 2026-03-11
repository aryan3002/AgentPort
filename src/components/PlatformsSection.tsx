"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Monitor,
  Bot,
  Globe,
  Search,
  Sparkles,
  Code,
  Wind,
  PlugZap,
  Info,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Platform data                                                              */
/* -------------------------------------------------------------------------- */

interface Platform {
  name: string;
  protocol: string;
  icon: React.ElementType;
}

const platforms: Platform[] = [
  { name: "Claude", protocol: "via MCP Streamable HTTP", icon: MessageSquare },
  { name: "Claude Desktop", protocol: "via claude_desktop_config.json", icon: Monitor },
  { name: "ChatGPT", protocol: "via OpenAI Responses API", icon: Bot },
  { name: "Chrome AI", protocol: "via WebMCP script tag", icon: Globe },
  { name: "Google AI Mode", protocol: "via UCP submission", icon: Search },
  { name: "Gemini", protocol: "via UCP profile", icon: Sparkles },
  { name: "Cursor", protocol: "via MCP", icon: Code },
  { name: "Windsurf", protocol: "via MCP", icon: Wind },
  { name: "Any MCP Client", protocol: "via Streamable HTTP", icon: PlugZap },
];

/* -------------------------------------------------------------------------- */
/*  Motion variants                                                            */
/* -------------------------------------------------------------------------- */

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

const calloutVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.5, ease: "easeOut" as const },
  },
};

/* -------------------------------------------------------------------------- */
/*  PlatformsSection                                                           */
/* -------------------------------------------------------------------------- */

export default function PlatformsSection() {
  return (
    <section id="platforms-grid" className="py-24 md:py-32 px-4">
      <motion.div
        className="max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Works everywhere agents live.
        </h2>

        {/* Platform grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {platforms.map((platform, i) => {
            const Icon = platform.icon;

            return (
              <motion.div
                key={platform.name}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-card p-6 rounded-xl text-center border border-white/6
                  grayscale opacity-60
                  hover:grayscale-0 hover:opacity-100
                  hover:border-[#7C3AED]/30 hover:scale-[1.02]
                  transition-all duration-300 cursor-default"
              >
                <div className="flex justify-center mb-3">
                  <Icon className="w-8 h-8 text-white/80" />
                </div>
                <p className="font-bold text-white text-sm">{platform.name}</p>
                <p className="text-xs text-text-muted mt-1">{platform.protocol}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Callout box */}
        <motion.div
          variants={calloutVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card p-6 rounded-xl border-l-4 border-[#06B6D4]"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" />
            <p className="text-text-secondary text-sm leading-relaxed">
              AgentPort uses the{" "}
              <span className="text-white font-semibold">OpenAI Responses API</span>{" "}
              — NOT the deprecated Assistants API (shutting down August 2026).
              Future-proof from day one.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
