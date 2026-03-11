"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  FileJson,
  Globe,
  Database,
  Wrench,
  Clock,
  Zap,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Connector {
  id: string;
  name: string;
  badge?: { label: string; className: string };
  icon: React.ElementType;
  iconColor: string;
  description: string;
  autoGenerates: string;
  extras: { label: string; value: string }[];
  setupTime?: string;
}

const connectors: Connector[] = [
  {
    id: "shopify",
    name: "Shopify",
    badge: {
      label: "Most Popular",
      className:
        "text-xs bg-[#7C3AED]/20 text-[#7C3AED] rounded-full px-2 py-0.5",
    },
    icon: ShoppingBag,
    iconColor: "text-green-400",
    description:
      "Connect your Shopify store with your Admin API token. AgentPort integrates with both the Admin REST API and Storefront GraphQL API.",
    autoGenerates:
      "6 tools (search, details, inventory, create cart, add to cart, checkout URL)",
    extras: [
      {
        label: "Highlight",
        value: "Full transactional \u2014 agents can actually complete purchases.",
      },
    ],
    setupTime: "2 minutes",
  },
  {
    id: "product-feed",
    name: "Product Feed",
    icon: FileJson,
    iconColor: "text-cyan-400",
    description:
      "Point us at your product feed URL (CSV, JSON array, or Google Shopping XML/RSS). We parse it, normalize it, and make it fully searchable.",
    autoGenerates: "3 tools (search, details, inventory)",
    extras: [
      {
        label: "Note",
        value: "Browse and discover only; no cart/checkout needed.",
      },
    ],
    setupTime: "30 seconds",
  },
  {
    id: "custom-rest",
    name: "Custom REST API",
    icon: Globe,
    iconColor: "text-blue-400",
    description:
      "Have your own backend? Define which endpoints you want to expose. Each endpoint becomes a named MCP tool.",
    autoGenerates: "As many tools as endpoints you configure",
    extras: [
      {
        label: "Ideal for",
        value: "Custom marketplaces, internal tools, specialized databases",
      },
    ],
    setupTime: "5 minutes",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    badge: {
      label: "Beta",
      className:
        "text-xs bg-green-500/20 text-green-400 rounded-full px-2 py-0.5",
    },
    icon: Database,
    iconColor: "text-green-500",
    description:
      "Connect your MongoDB Atlas or self-hosted instance. Domain-aware: automatically selects ecommerce tools or rental/real estate tools.",
    autoGenerates: "3\u20136 tools depending on domain",
    extras: [
      {
        label: "Domains",
        value: "Ecommerce OR Real Estate / Rentals",
      },
    ],
  },
  {
    id: "manual-builder",
    name: "Manual Tool Builder",
    icon: Wrench,
    iconColor: "text-orange-400",
    description:
      "Write your own tool definitions directly in the dashboard. Full control over name, description, input schema, and handler.",
    autoGenerates: "Unlimited \u2014 you define them",
    extras: [],
  },
];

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
    transition: { duration: 0.4, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function ConnectorsSection() {
  const [activeConnector, setActiveConnector] = useState<string>("shopify");

  const selected = connectors.find((c) => c.id === activeConnector)!;
  const Icon = selected.icon;

  return (
    <section id="connectors" className="py-24 md:py-32 px-4">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">
          Connect anything.{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            Auto-generate everything.
          </span>
        </h2>
        <p className="text-text-secondary text-center text-lg mb-12 max-w-2xl mx-auto">
          Pick a connector, supply your credentials, and AgentPort builds
          production-ready MCP tools automatically.
        </p>

        {/* Connector selector grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {connectors.map((connector, i) => {
            const ConnIcon = connector.icon;
            const isActive = activeConnector === connector.id;

            return (
              <motion.button
                key={connector.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onClick={() => setActiveConnector(connector.id)}
                className={cn(
                  "glass-card p-4 rounded-xl cursor-pointer transition-all duration-200 text-left",
                  "hover:border-[#7C3AED]/40",
                  isActive
                    ? "border-[#7C3AED]/60 bg-[#7C3AED]/5"
                    : "border-white/6"
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <ConnIcon className={cn("w-5 h-5", connector.iconColor)} />
                  <span className="text-sm font-semibold text-white truncate">
                    {connector.name}
                  </span>
                </div>
                {connector.badge && (
                  <span className={connector.badge.className}>
                    {connector.badge.label}
                  </span>
                )}
                {!connector.badge && (
                  <span className="text-xs text-text-muted">Connector</span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Detail panel */}
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="gradient-border p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: connector info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    "bg-white/5"
                  )}
                >
                  <Icon className={cn("w-6 h-6", selected.iconColor)} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selected.name}
                  </h3>
                  {selected.badge && (
                    <span className={cn("ml-0 mt-1 inline-block", selected.badge.className)}>
                      {selected.badge.label}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-text-secondary leading-relaxed mb-6">
                {selected.description}
              </p>

              {/* Extra details */}
              {selected.extras.map((extra) => (
                <div key={extra.label} className="mb-3">
                  <span className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                    {extra.label}
                  </span>
                  <p className="text-text-secondary text-sm mt-0.5">
                    {extra.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Right: auto-generated tools + setup time */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-[#7C3AED]" />
                  <span className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                    Auto-generates
                  </span>
                </div>
                <div className="glass-card rounded-lg p-4 mb-6">
                  <p className="text-white font-mono text-sm">
                    {selected.autoGenerates}
                  </p>
                </div>
              </div>

              {selected.setupTime && (
                <div className="flex items-center gap-3 glass-card rounded-lg p-4">
                  <Clock className="w-5 h-5 text-success shrink-0" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-text-muted font-semibold block">
                      Setup time
                    </span>
                    <span className="text-white font-semibold">
                      {selected.setupTime}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Footer / coming soon */}
        <motion.p
          className="text-text-secondary italic text-center mt-10 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          WooCommerce, Magento, BigCommerce, and Salesforce Commerce Cloud
          coming soon.{" "}
          <a
            href="#"
            className="text-[#7C3AED] hover:text-[#7C3AED]/80 transition-colors inline-flex items-center gap-1 not-italic font-medium"
          >
            Join the waitlist <ArrowRight className="w-3 h-3" />
          </a>
        </motion.p>
      </motion.div>
    </section>
  );
}
