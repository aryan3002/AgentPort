"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Server, Globe, Search, Copy, Check } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Protocol data                                                              */
/* -------------------------------------------------------------------------- */

interface Protocol {
  icon: typeof Server;
  iconColor: string;
  glowColor: string;
  borderHoverColor: string;
  title: string;
  headline: string;
  description: string;
  code: string;
  badges: string[];
  note: string;
}

const protocols: Protocol[] = [
  {
    icon: Server,
    iconColor: "#7C3AED",
    glowColor: "rgba(124, 58, 237, 0.15)",
    borderHoverColor: "rgba(124, 58, 237, 0.4)",
    title: "MCP Streamable HTTP Endpoint",
    headline: "For Claude, ChatGPT, and any MCP client",
    description:
      "Your personal MCP server, hosted and managed. Works with Claude Desktop, Claude.ai Projects, ChatGPT via OpenAI Responses API, and any MCP-compatible tool.",
    code: `// claude_desktop_config.json
{
  "mcpServers": {
    "acme-shoes": {
      "url": "https://agentport.dev/api/acme-shoes/mcp",
      "headers": {
        "Authorization": "Bearer ap_live_xxxx"
      }
    }
  }
}`,
    badges: ["Claude", "ChatGPT", "Cursor", "MCP Clients"],
    note: "Authenticated endpoint. API key scoped per-client for full audit trail.",
  },
  {
    icon: Globe,
    iconColor: "#06B6D4",
    glowColor: "rgba(6, 182, 212, 0.15)",
    borderHoverColor: "rgba(6, 182, 212, 0.4)",
    title: "WebMCP Browser Script",
    headline: "For Chrome browser AI (Chrome 146+)",
    description:
      "A single script tag makes your website's tools available to any browser AI agent. Zero authentication required.",
    code: `<!-- Add to your website's <head> -->
<script
  src="https://agentport.dev/api/acme-shoes/webmcp.js"
  defer
></script>`,
    badges: ["Chrome AI", "WebMCP"],
    note: "Zero-auth public endpoint. Browser agents discover and call your tools directly.",
  },
  {
    icon: Search,
    iconColor: "#22C55E",
    glowColor: "rgba(34, 197, 94, 0.15)",
    borderHoverColor: "rgba(34, 197, 94, 0.4)",
    title: "Universal Context Profile (UCP)",
    headline: "For Google AI Mode & Gemini",
    description:
      "A structured machine-readable profile that Google's AI Mode and Gemini use to recommend your products.",
    code: `# Submit to Google Search Console
GET https://agentport.dev/api/acme-shoes/ucp

# Returns structured JSON profile:
# - Business info
# - Product catalog summary
# - Available MCP tools
# - Commerce capabilities`,
    badges: ["Google AI Mode", "Gemini"],
    note: "Google AI Mode is already indexing UCP profiles.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Motion variants                                                            */
/* -------------------------------------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/* -------------------------------------------------------------------------- */
/*  Copy button component                                                      */
/* -------------------------------------------------------------------------- */

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors text-text-muted hover:text-white"
      aria-label="Copy code"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} />
      )}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Protocol card component                                                    */
/* -------------------------------------------------------------------------- */

function ProtocolCard({ protocol }: { protocol: Protocol }) {
  const Icon = protocol.icon;

  return (
    <motion.div
      variants={cardVariants}
      className="relative overflow-hidden bg-[#0F0F0F] border border-white/5 rounded-2xl p-6 md:p-8 group transition-all duration-300 hover:-translate-y-1"
      style={{
        ["--glow-color" as string]: protocol.glowColor,
        ["--border-hover" as string]: protocol.borderHoverColor,
      }}
      whileHover={{
        borderColor: protocol.borderHoverColor,
      }}
    >
      {/* Subtle glow effect */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${protocol.glowColor} 0%, transparent 70%)`,
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${protocol.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
        style={{ backgroundColor: `${protocol.iconColor}15` }}
      >
        <Icon size={24} style={{ color: protocol.iconColor }} />
      </div>

      {/* Title */}
      <p
        className="text-xs font-semibold uppercase tracking-widest mb-2"
        style={{ color: protocol.iconColor }}
      >
        {protocol.title}
      </p>

      {/* Headline */}
      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
        {protocol.headline}
      </h3>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-6">
        {protocol.description}
      </p>

      {/* Code block */}
      <div className="relative bg-[#0D1117] rounded-lg p-4 font-mono text-sm mb-5 overflow-x-auto">
        <CopyButton text={protocol.code} />
        <pre className="text-text-secondary whitespace-pre leading-relaxed pr-8">
          {protocol.code}
        </pre>
      </div>

      {/* Compatible with badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        {protocol.badges.map((badge) => (
          <span
            key={badge}
            className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-text-secondary"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Note */}
      <p className="text-xs text-text-muted">{protocol.note}</p>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ProtocolsSection                                                           */
/* -------------------------------------------------------------------------- */

export default function ProtocolsSection() {
  return (
    <section id="platforms" className="py-24 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Headline */}
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          One setup.{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#22C55E] bg-clip-text text-transparent">
            Every AI platform.
          </span>
        </motion.h2>

        {/* Sub */}
        <motion.p
          className="text-text-secondary text-lg text-center mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Other tools give you one integration. AgentPort gives you three.
        </motion.p>

        {/* Protocol cards */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {protocols.map((protocol) => (
            <ProtocolCard key={protocol.title} protocol={protocol} />
          ))}
        </motion.div>

        {/* Footer text */}
        <motion.p
          className="text-center text-text-secondary max-w-2xl mx-auto mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          No other platform gives you all three. Most tools stop at one protocol
          and leave the rest of the AI web invisible to you.
        </motion.p>
      </div>
    </section>
  );
}
