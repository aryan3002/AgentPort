"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Zap,
  RefreshCw,
  BarChart,
  Building,
  Plug,
  Brain,
  Database,
  ChevronDown,
  Bot,
  Server,
  Package,
  HardDrive,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Architecture flow nodes                                                    */
/* -------------------------------------------------------------------------- */

interface FlowNode {
  label: string;
  icon: React.ElementType;
  color: string;
}

const flowNodes: FlowNode[] = [
  { label: "AI Agent", icon: Bot, color: "text-violet-400" },
  { label: "AgentPort MCP Server", icon: Server, color: "text-[#7C3AED]" },
  { label: "Kernel Packages", icon: Package, color: "text-cyan-400" },
  { label: "Supabase PostgreSQL", icon: HardDrive, color: "text-green-400" },
  { label: "External APIs", icon: Globe, color: "text-blue-400" },
];

/* -------------------------------------------------------------------------- */
/*  Architecture highlights                                                    */
/* -------------------------------------------------------------------------- */

interface Highlight {
  icon: React.ElementType;
  text: string;
}

const highlights: Highlight[] = [
  { icon: Lock, text: "Per-tenant API key auth \u2014 Bearer token validation on every request" },
  { icon: Zap, text: "Streamable HTTP transport \u2014 stateful sessions with 30-min TTL" },
  { icon: RefreshCw, text: "Session isolation \u2014 one McpServer instance per session" },
  { icon: BarChart, text: "Real-time quota enforcement \u2014 1,000 tool calls/day" },
  { icon: Building, text: "True multi-tenancy \u2014 unlimited tenants via slug routing" },
  { icon: Plug, text: "Connector capability flags \u2014 never generates tools the connector can\u2019t handle" },
  { icon: Brain, text: "Agent platform detection \u2014 every request tagged" },
  { icon: Database, text: "PostgreSQL via Supabase \u2014 RLS-enforced tenant isolation" },
];

/* -------------------------------------------------------------------------- */
/*  Tech stack badges                                                          */
/* -------------------------------------------------------------------------- */

const techStack = [
  "TypeScript",
  "Node.js",
  "Hono",
  "MCP SDK",
  "Supabase",
  "Turborepo",
  "Fly.io",
  "Vercel",
];

/* -------------------------------------------------------------------------- */
/*  Motion variants                                                            */
/* -------------------------------------------------------------------------- */

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const highlightVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, delay: i * 0.06, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

/* -------------------------------------------------------------------------- */
/*  Animated connector dot                                                     */
/* -------------------------------------------------------------------------- */

function ConnectorLine() {
  return (
    <div className="relative w-px h-12 mx-auto overflow-hidden">
      {/* Static gradient line */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#7C3AED] to-[#4F46E5]" />
      {/* Animated dot */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-lg shadow-[#7C3AED]/50"
        animate={{ y: [0, 40, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut" as const,
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ArchitectureSection                                                        */
/* -------------------------------------------------------------------------- */

export default function ArchitectureSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="architecture" className="py-24 md:py-32 px-4">
      <motion.div
        className="max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">
          Enterprise-grade infrastructure.{" "}
          <span className="text-text-muted">Startup simplicity.</span>
        </h2>

        {/* Architecture flow diagram */}
        <div className="flex flex-col items-center my-16">
          {flowNodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <div key={node.label}>
                <motion.div
                  custom={i}
                  variants={nodeVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="glass-card px-8 py-4 rounded-xl flex items-center gap-3 border border-white/6 hover:border-[#7C3AED]/30 transition-colors"
                >
                  <Icon className={cn("w-5 h-5", node.color)} />
                  <span className="text-sm font-semibold text-white">
                    {node.label}
                  </span>
                </motion.div>
                {i < flowNodes.length - 1 && <ConnectorLine />}
              </div>
            );
          })}
        </div>

        {/* Toggle button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors"
          >
            {expanded ? "Hide" : "Show"} architecture details
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </button>
        </div>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" as const }}
              className="overflow-hidden"
            >
              {/* Architecture highlights grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                {highlights.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.text}
                      custom={i}
                      variants={highlightVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="glass-card p-4 rounded-lg flex items-start gap-3"
                    >
                      <Icon className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
                      <p className="text-sm text-text-secondary">{item.text}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Tech stack */}
              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold mb-4">
                  Built with
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
