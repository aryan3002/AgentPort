"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Tool data                                                          */
/* ------------------------------------------------------------------ */

interface Tool {
  name: string;
  type: "read" | "transactional";
  description: string;
  inputSchema: object;
}

const ecommerceTools: Tool[] = [
  {
    name: "search_products",
    type: "read",
    description:
      "Search catalog by keyword, category, price range. Call this before get_product_details.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        category: { type: "string" },
        min_price: { type: "number" },
        max_price: { type: "number" },
      },
      required: ["query"],
    },
  },
  {
    name: "get_product_details",
    type: "read",
    description:
      "Full product with all variants, pricing, images, and inventory status.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: { type: "string" },
      },
      required: ["product_id"],
    },
  },
  {
    name: "check_inventory",
    type: "read",
    description: "Real-time stock check. Call before adding to cart.",
    inputSchema: {
      type: "object",
      properties: {
        variant_id: { type: "string" },
      },
      required: ["variant_id"],
    },
  },
  {
    name: "create_cart",
    type: "transactional",
    description:
      "Creates a cart with items. Returns cart_id and checkoutUrl.",
    inputSchema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              variant_id: { type: "string" },
              quantity: { type: "number" },
            },
          },
        },
      },
      required: ["items"],
    },
  },
  {
    name: "add_to_cart",
    type: "transactional",
    description:
      "Adds item to existing cart. Requires cart_id from create_cart.",
    inputSchema: {
      type: "object",
      properties: {
        cart_id: { type: "string" },
        variant_id: { type: "string" },
        quantity: { type: "number" },
      },
      required: ["cart_id", "variant_id"],
    },
  },
  {
    name: "get_checkout_url",
    type: "transactional",
    description:
      "Returns checkout URL. Send this to user to complete purchase.",
    inputSchema: {
      type: "object",
      properties: {
        cart_id: { type: "string" },
      },
      required: ["cart_id"],
    },
  },
];

const realEstateTools: Tool[] = [
  {
    name: "search_properties",
    type: "read",
    description:
      "Filter by city, locality, type, bedrooms, budget. IMPORTANT: Only apply filters the user explicitly mentioned.",
    inputSchema: {
      type: "object",
      properties: {
        city: { type: "string" },
        locality: { type: "string" },
        property_type: { type: "string" },
        bedrooms: { type: "number" },
        min_budget: { type: "number" },
        max_budget: { type: "number" },
      },
      required: ["city"],
    },
  },
  {
    name: "get_property_details",
    type: "read",
    description:
      "Full property listing with images, amenities, floor plan, and pricing.",
    inputSchema: {
      type: "object",
      properties: {
        property_id: { type: "string" },
      },
      required: ["property_id"],
    },
  },
  {
    name: "check_availability",
    type: "read",
    description:
      "Check if a property is currently available for rent or purchase.",
    inputSchema: {
      type: "object",
      properties: {
        property_id: { type: "string" },
      },
      required: ["property_id"],
    },
  },
  {
    name: "compare_properties",
    type: "read",
    description:
      "Side-by-side comparison of 2\u20134 listings on rent, deposit, area, amenities.",
    inputSchema: {
      type: "object",
      properties: {
        property_ids: {
          type: "array",
          items: { type: "string" },
        },
      },
      required: ["property_ids"],
    },
  },
  {
    name: "schedule_visit",
    type: "transactional",
    description:
      "Book a visit. IMPORTANT: Confirm with user before calling this tool.",
    inputSchema: {
      type: "object",
      properties: {
        property_id: { type: "string" },
        date: { type: "string" },
        time: { type: "string" },
        name: { type: "string" },
        phone: { type: "string" },
      },
      required: ["property_id", "date", "name", "phone"],
    },
  },
  {
    name: "get_neighborhood_info",
    type: "read",
    description:
      "Schools, hospitals, transit, restaurants, and safety scores for a given locality.",
    inputSchema: {
      type: "object",
      properties: {
        locality: { type: "string" },
        city: { type: "string" },
      },
      required: ["locality"],
    },
  },
];

const tabs = [
  { id: "ecommerce", label: "E-commerce", tools: ecommerceTools },
  { id: "realestate", label: "Real Estate / Rentals", tools: realEstateTools },
] as const;

/* ------------------------------------------------------------------ */
/*  JSON syntax highlighting                                           */
/* ------------------------------------------------------------------ */

function syntaxHighlight(json: string): React.ReactNode[] {
  // We split the JSON into lines and apply coloring per token type
  const lines = json.split("\n");
  return lines.map((line, lineIdx) => {
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let key = 0;

    while (remaining.length > 0) {
      // Match a JSON key (quoted string followed by colon)
      const keyMatch = remaining.match(/^(\s*)"([^"]*)"(\s*:\s*)/);
      if (keyMatch) {
        parts.push(
          <span key={key++} className="text-white/30">
            {keyMatch[1]}
          </span>
        );
        parts.push(
          <span key={key++} className="text-cyan-400">
            &quot;{keyMatch[2]}&quot;
          </span>
        );
        parts.push(
          <span key={key++} className="text-white/50">
            {keyMatch[3]}
          </span>
        );
        remaining = remaining.slice(keyMatch[0].length);
        continue;
      }

      // Match a string value
      const stringMatch = remaining.match(/^"([^"]*)"/);
      if (stringMatch) {
        parts.push(
          <span key={key++} className="text-green-400">
            &quot;{stringMatch[1]}&quot;
          </span>
        );
        remaining = remaining.slice(stringMatch[0].length);
        continue;
      }

      // Match boolean / null
      const boolMatch = remaining.match(/^(true|false|null)/);
      if (boolMatch) {
        parts.push(
          <span key={key++} className="text-orange-400">
            {boolMatch[1]}
          </span>
        );
        remaining = remaining.slice(boolMatch[0].length);
        continue;
      }

      // Match number
      const numMatch = remaining.match(/^(-?\d+\.?\d*)/);
      if (numMatch) {
        parts.push(
          <span key={key++} className="text-orange-400">
            {numMatch[1]}
          </span>
        );
        remaining = remaining.slice(numMatch[0].length);
        continue;
      }

      // Default: take one character
      parts.push(
        <span key={key++} className="text-white/40">
          {remaining[0]}
        </span>
      );
      remaining = remaining.slice(1);
    }

    return (
      <span key={lineIdx}>
        {parts}
        {lineIdx < lines.length - 1 ? "\n" : ""}
      </span>
    );
  });
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function ToolsShowcaseSection() {
  const [activeTab, setActiveTab] = useState<string>("ecommerce");
  const [selectedTool, setSelectedTool] = useState<string>("search_products");

  const currentTabData = tabs.find((t) => t.id === activeTab)!;
  const currentTool = currentTabData.tools.find(
    (t) => t.name === selectedTool
  );

  // When switching tabs, select the first tool of the new tab
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    const tab = tabs.find((t) => t.id === tabId)!;
    setSelectedTool(tab.tools[0].name);
  };

  // Build the MCP definition object for display
  const mcpDefinition = currentTool
    ? {
        name: currentTool.name,
        description: currentTool.description,
        inputSchema: currentTool.inputSchema,
      }
    : null;

  const jsonString = mcpDefinition
    ? JSON.stringify(mcpDefinition, null, 2)
    : "";

  return (
    <section id="tools" className="py-24 md:py-32 px-4">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">
          Production tools.{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            Zero description writing.
          </span>
        </h2>
        <p className="text-text-secondary text-center text-lg mb-10 max-w-2xl mx-auto">
          Every auto-generated tool ships with LLM-optimized descriptions,
          strict input schemas, and anti-hallucination prompting.
        </p>

        {/* Tab switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-1 glass-card rounded-full p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={cn(
                  "relative px-5 py-2 text-sm font-medium rounded-full transition-all duration-200",
                  activeTab === tab.id
                    ? "text-white"
                    : "text-text-secondary hover:text-white"
                )}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeToolTab"
                    className="absolute inset-0 bg-[#7C3AED]/20 border border-[#7C3AED]/40 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Terminal-style tool explorer */}
        <motion.div
          className="gradient-border overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0D1117]">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            <span className="ml-3 text-xs text-text-muted font-mono">
              mcp-tool-explorer
            </span>
          </div>

          <div className="flex flex-col md:flex-row min-h-[420px]">
            {/* Left column: tool list */}
            <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-white/5 bg-[#0D1117]/50">
              <div className="p-3">
                <span className="text-xs uppercase tracking-wider text-text-muted font-semibold px-2">
                  {currentTabData.label} Tools ({currentTabData.tools.length})
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {currentTabData.tools.map((tool) => {
                    const isSelected = selectedTool === tool.name;
                    return (
                      <button
                        key={tool.name}
                        onClick={() => setSelectedTool(tool.name)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                          isSelected
                            ? "bg-white/5"
                            : "hover:bg-white/[0.02]"
                        )}
                      >
                        <span
                          className={cn(
                            "w-2.5 h-2.5 rounded-full shrink-0",
                            tool.type === "transactional"
                              ? "bg-green-400"
                              : "bg-blue-400"
                          )}
                        />
                        <span
                          className={cn(
                            "font-mono text-sm truncate",
                            isSelected
                              ? "text-white"
                              : "text-text-secondary"
                          )}
                        >
                          {tool.name}
                        </span>
                        {tool.type === "transactional" && (
                          <span className="ml-auto text-[10px] uppercase tracking-wider text-green-400/60 font-semibold shrink-0">
                            write
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Legend */}
              <div className="p-4 border-t border-white/5 flex items-center gap-4 text-xs text-text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  Read-only
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  Transactional
                </span>
              </div>
            </div>

            {/* Right column: JSON definition */}
            <div className="w-full md:w-2/3 bg-[#0D1117]">
              <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <span className="text-xs text-text-muted font-mono">
                  MCP Tool Definition
                </span>
                {currentTool && (
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium",
                      currentTool.type === "transactional"
                        ? "bg-green-400/10 text-green-400"
                        : "bg-blue-400/10 text-blue-400"
                    )}
                  >
                    {currentTool.type === "transactional"
                      ? "Transactional"
                      : "Read-only"}
                  </span>
                )}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTool}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <pre className="p-4 font-mono text-sm leading-relaxed overflow-x-auto max-h-[360px] overflow-y-auto">
                    <code>{syntaxHighlight(jsonString)}</code>
                  </pre>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Callout box */}
        <motion.div
          className="glass-card p-6 border-l-4 border-[#7C3AED] mt-10 rounded-r-xl"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div className="space-y-3">
              <p className="text-text-secondary text-sm leading-relaxed">
                <span className="text-white font-medium">
                  LLM-tested descriptions.
                </span>{" "}
                All tool descriptions are validated for{" "}
                <span className="text-white">
                  &#8805;90% correct first-attempt invocation
                </span>{" "}
                on GPT-4o, Claude 3.5, and Gemini.
              </p>
              <p className="text-text-secondary text-sm leading-relaxed flex items-start gap-2">
                <Shield className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                <span>
                  <span className="text-white font-medium">
                    Anti-hallucination prompting built in
                  </span>{" "}
                  &mdash; agents are instructed not to assume filters the user
                  never mentioned.
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
