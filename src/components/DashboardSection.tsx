"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layout,
  Settings,
  PlugZap,
  Share2,
  BarChart3,
  Calendar,
  Copy,
  ChevronRight,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Tab data                                                                   */
/* -------------------------------------------------------------------------- */

interface DashboardTab {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
  mockup: React.ReactNode;
}

/* -------------------------------------------------------------------------- */
/*  Mockup components                                                          */
/* -------------------------------------------------------------------------- */

function OnboardingMockup() {
  const steps = ["Business Info", "Connector", "Review", "Deploy"];
  return (
    <div className="space-y-6">
      {/* Step indicators */}
      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                i <= 1
                  ? "bg-[#7C3AED] text-white"
                  : "bg-white/5 text-text-muted border border-white/10"
              )}
            >
              {i + 1}
            </div>
            <span className="text-xs text-text-muted hidden sm:inline">{step}</span>
            {i < steps.length - 1 && (
              <ChevronRight className="w-3 h-3 text-white/20" />
            )}
          </div>
        ))}
      </div>
      {/* Form mockup */}
      <div className="space-y-4">
        <div>
          <label className="text-xs text-text-muted block mb-1">Business Name</label>
          <div className="h-10 rounded-lg bg-white/5 border border-white/10 px-3 flex items-center text-sm text-white/60">
            Acme Shoes
          </div>
        </div>
        <div>
          <label className="text-xs text-text-muted block mb-1">Industry</label>
          <div className="h-10 rounded-lg bg-white/5 border border-white/10 px-3 flex items-center text-sm text-white/60">
            E-commerce
          </div>
        </div>
        <div className="flex justify-end">
          <div className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm font-semibold">
            Next Step
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolManagerMockup() {
  const tools = [
    { name: "search_products", enabled: true },
    { name: "get_product_details", enabled: true },
    { name: "check_inventory", enabled: true },
    { name: "create_cart", enabled: false },
    { name: "add_to_cart", enabled: false },
    { name: "get_checkout_url", enabled: true },
  ];
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-text-muted uppercase tracking-wider font-semibold">
          Active Tools
        </span>
        <span className="text-xs text-[#7C3AED]">+ Add Custom Tool</span>
      </div>
      {tools.map((tool) => (
        <div
          key={tool.name}
          className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5"
        >
          <span className="text-sm text-white font-mono">{tool.name}</span>
          {tool.enabled ? (
            <ToggleRight className="w-6 h-6 text-[#7C3AED]" />
          ) : (
            <ToggleLeft className="w-6 h-6 text-white/20" />
          )}
        </div>
      ))}
    </div>
  );
}

function ConnectorSetupMockup() {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs text-text-muted block mb-1">
          Shopify Store URL
        </label>
        <div className="h-10 rounded-lg bg-white/5 border border-white/10 px-3 flex items-center text-sm text-white/40">
          acme-shoes.myshopify.com
        </div>
      </div>
      <div>
        <label className="text-xs text-text-muted block mb-1">
          Admin API Token
        </label>
        <div className="h-10 rounded-lg bg-white/5 border border-white/10 px-3 flex items-center text-sm text-white/40">
          shpat_••••••••••••••••
        </div>
      </div>
      <div>
        <label className="text-xs text-text-muted block mb-1">
          Storefront Token (optional)
        </label>
        <div className="h-10 rounded-lg bg-white/5 border border-white/10 px-3 flex items-center text-sm text-white/40">
          Enter token...
        </div>
      </div>
      <div className="flex items-center gap-2 pt-2">
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <span className="text-xs text-green-400">Connection verified</span>
      </div>
    </div>
  );
}

function IntegrationHubMockup() {
  const items = [
    { label: "MCP Endpoint", value: "https://agentport.dev/api/acme/mcp" },
    { label: "WebMCP Script", value: '<script src="agentport.dev/webmcp.js">' },
    { label: "UCP Profile", value: "https://agentport.dev/ucp/acme" },
  ];
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="p-3 rounded-lg bg-white/[0.02] border border-white/5"
        >
          <span className="text-xs text-text-muted block mb-1">{item.label}</span>
          <div className="flex items-center justify-between gap-2">
            <code className="text-xs text-white/80 font-mono truncate">
              {item.value}
            </code>
            <button className="shrink-0 p-1.5 rounded-md hover:bg-white/5 transition-colors">
              <Copy className="w-3.5 h-3.5 text-text-muted" />
            </button>
          </div>
        </div>
      ))}
      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
        <span className="text-xs text-text-muted block mb-1">Test Command</span>
        <div className="flex items-center justify-between gap-2">
          <code className="text-xs text-cyan-400 font-mono truncate">
            curl -X POST https://agentport.dev/api/acme/mcp
          </code>
          <button className="shrink-0 p-1.5 rounded-md hover:bg-white/5 transition-colors">
            <Copy className="w-3.5 h-3.5 text-text-muted" />
          </button>
        </div>
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const bars = [
    { label: "Mon", height: 60, color: "bg-[#7C3AED]" },
    { label: "Tue", height: 85, color: "bg-[#7C3AED]" },
    { label: "Wed", height: 45, color: "bg-[#7C3AED]" },
    { label: "Thu", height: 95, color: "bg-[#7C3AED]" },
    { label: "Fri", height: 70, color: "bg-[#7C3AED]" },
    { label: "Sat", height: 30, color: "bg-[#4F46E5]" },
    { label: "Sun", height: 20, color: "bg-[#4F46E5]" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-text-muted">Total Calls This Week</p>
          <p className="text-2xl font-bold text-white">2,847</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-muted">Avg Latency</p>
          <p className="text-lg font-semibold text-green-400">142ms</p>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-[120px]">
        {bars.map((bar) => (
          <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={cn("w-full rounded-t-sm", bar.color)}
              style={{ height: `${bar.height}%` }}
            />
            <span className="text-[10px] text-text-muted">{bar.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-xs text-text-muted">Error rate: 0.3%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#7C3AED]" />
          <span className="text-xs text-text-muted">Claude: 68%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#4F46E5]" />
          <span className="text-xs text-text-muted">ChatGPT: 32%</span>
        </div>
      </div>
    </div>
  );
}

function VisitRequestsMockup() {
  const requests = [
    {
      visitor: "Priya Sharma",
      phone: "+91 98765 43210",
      date: "Mar 12, 2026",
      property: "Sunny 1BHK, Koramangala",
    },
    {
      visitor: "Rahul Mehta",
      phone: "+91 87654 32109",
      date: "Mar 13, 2026",
      property: "2BHK Penthouse, Indiranagar",
    },
    {
      visitor: "Ananya Patel",
      phone: "+91 76543 21098",
      date: "Mar 14, 2026",
      property: "Studio Apt, HSR Layout",
    },
    {
      visitor: "Karan Singh",
      phone: "+91 65432 10987",
      date: "Mar 15, 2026",
      property: "3BHK Villa, Whitefield",
    },
  ];
  return (
    <div>
      {/* Header row */}
      <div className="grid grid-cols-4 gap-2 pb-2 border-b border-white/10 mb-2">
        {["Visitor", "Phone", "Date", "Property"].map((h) => (
          <span key={h} className="text-[10px] uppercase tracking-wider text-text-muted font-semibold">
            {h}
          </span>
        ))}
      </div>
      {/* Data rows */}
      {requests.map((req, i) => (
        <div
          key={i}
          className="grid grid-cols-4 gap-2 py-2.5 border-b border-white/5 last:border-b-0"
        >
          <span className="text-xs text-white truncate">{req.visitor}</span>
          <span className="text-xs text-text-muted truncate">{req.phone}</span>
          <span className="text-xs text-text-muted truncate">{req.date}</span>
          <span className="text-xs text-text-secondary truncate">{req.property}</span>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tabs definition                                                            */
/* -------------------------------------------------------------------------- */

const tabs: DashboardTab[] = [
  {
    id: "onboarding",
    label: "Onboarding Wizard",
    icon: Layout,
    description:
      "4 screens from zero to live MCP endpoint. Business name, connector choice, review, deploy. Your endpoint is ready before you finish your coffee.",
    mockup: <OnboardingMockup />,
  },
  {
    id: "tools",
    label: "Tool Manager",
    icon: Settings,
    description:
      "See every tool your agents can call. Edit descriptions, toggle tools on/off, add custom tools manually.",
    mockup: <ToolManagerMockup />,
  },
  {
    id: "connector",
    label: "Connector Setup",
    icon: PlugZap,
    description:
      "Paste your Shopify token. Point to your feed URL. Define your API endpoints.",
    mockup: <ConnectorSetupMockup />,
  },
  {
    id: "integration",
    label: "Integration Hub",
    icon: Share2,
    description:
      "One page with everything you need: MCP endpoint URL, WebMCP script, UCP profile, example config, curl test command.",
    mockup: <IntegrationHubMockup />,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    description:
      "See which AI agents call your tools. Track volume, error rates, latency in real time.",
    mockup: <AnalyticsMockup />,
  },
  {
    id: "visits",
    label: "Visit Requests",
    icon: Calendar,
    description:
      "Every agent-initiated visit booking as a structured request — visitor, phone, date, property.",
    mockup: <VisitRequestsMockup />,
  },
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

/* -------------------------------------------------------------------------- */
/*  DashboardSection                                                           */
/* -------------------------------------------------------------------------- */

export default function DashboardSection() {
  const [activeTab, setActiveTab] = useState("onboarding");

  const active = tabs.find((t) => t.id === activeTab)!;
  const ActiveIcon = active.icon;

  return (
    <section id="dashboard" className="py-24 md:py-32 px-4">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          A dashboard built for merchants,{" "}
          <span className="text-text-muted">not engineers.</span>
        </h2>

        {/* Tab bar */}
        <div className="overflow-x-auto scrollbar-hide mb-8">
          <div className="flex gap-2 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "bg-[#7C3AED]/10 text-white border border-[#7C3AED]/40"
                      : "text-text-muted hover:text-white hover:bg-white/5 border border-transparent"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Description panel */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center">
                  <ActiveIcon className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <h3 className="text-xl font-bold text-white">{active.label}</h3>
              </div>
              <p className="text-text-secondary leading-relaxed text-lg">
                {active.description}
              </p>
            </div>

            {/* Mockup panel */}
            <div className="bg-[#0D1117] rounded-xl border border-white/5 p-6 min-h-[300px]">
              {active.mockup}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
