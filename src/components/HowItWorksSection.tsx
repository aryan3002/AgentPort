"use client";

import { motion } from "framer-motion";
import { UserPlus, PlugZap, Wand2, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  number: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Sign up & name your endpoint",
    description:
      "Enter your business name. We derive your unique slug (e.g., 'Acme Shoes' \u2192 acme-shoes) and show you your future MCP endpoint: https://agentport.dev/api/acme-shoes/mcp",
    icon: UserPlus,
  },
  {
    number: 2,
    title: "Connect your data source",
    description:
      "Choose from Shopify, Product Feed (CSV/JSON/XML), MongoDB, or Custom REST API. Paste your credentials. We handle the rest.",
    icon: PlugZap,
  },
  {
    number: 3,
    title: "Tools are auto-generated",
    description:
      "AgentPort analyzes your connector capabilities and generates MCP tools \u2014 product search, inventory check, cart creation, checkout \u2014 with LLM-tested descriptions validated across Claude, GPT-4o, and Gemini.",
    icon: Wand2,
  },
  {
    number: 4,
    title: "Go live on every AI platform",
    description:
      "Copy your three integration artifacts \u2014 MCP endpoint, WebMCP script, UCP profile \u2014 and you\u2019re live everywhere AI agents operate.",
    icon: Rocket,
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Headline */}
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Deploy in 4 steps.{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            No engineers needed.
          </span>
        </motion.h2>

        {/* Vertical stepper */}
        <div className="relative">
          {steps.map((step, index) => {
            const isEven = index % 2 === 1;
            const isLast = index === steps.length - 1;
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                {/* Step row */}
                <motion.div
                  className={`flex items-start gap-6 md:gap-10 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                  initial={{
                    opacity: 0,
                    x: isEven ? 60 : -60,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  viewport={{ once: true }}
                >
                  {/* Step number circle */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] flex items-center justify-center font-bold text-sm text-white z-10">
                      {step.number}
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="gradient-border p-6 flex-1 mb-0">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">
                          {step.title}
                        </h3>
                        <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Connecting vertical line */}
                {!isLast && (
                  <div className="flex items-stretch ml-[19px] md:ml-[19px]">
                    <div className="w-px h-8 bg-gradient-to-b from-[#7C3AED] to-[#4F46E5] opacity-40" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
