"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is MCP and why does it matter?",
    answer:
      "MCP (Model Context Protocol) is the open standard that lets AI agents call external tools and APIs. Claude, ChatGPT, Gemini, and browser AI all speak MCP. If your business isn\u2019t on MCP, AI agents literally cannot interact with it.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No. The entire setup \u2014 from choosing a connector to getting a live MCP endpoint \u2014 happens in the AgentPort dashboard. No code, no SDK, no deployment.",
  },
  {
    question: "How is AgentPort different from building my own MCP server?",
    answer:
      "Building your own MCP server takes days and requires deep knowledge of the MCP protocol, tool description best practices, multi-tenant auth, and session management. AgentPort does all of this for you in under 5 minutes.",
  },
  {
    question:
      "What about ChatGPT \u2014 I heard the Assistants API is deprecated?",
    answer:
      "Correct. OpenAI\u2019s Assistants API shuts down August 2026. AgentPort is built on the modern OpenAI Responses API with native MCP support \u2014 the only correct approach for ChatGPT integration.",
  },
  {
    question: "What is WebMCP and UCP?",
    answer:
      "WebMCP is a new browser standard (Chrome 146+) where websites serve MCP tools as a JavaScript file, detectable by browser AI agents. UCP is a structured profile Google uses for AI Mode and Gemini to understand and recommend your business. AgentPort auto-generates both.",
  },
  {
    question: "Is my data safe? Are my API credentials secure?",
    answer:
      "Credentials are stored encrypted in your isolated tenant config in Supabase with Row Level Security enforced. Your data never touches other tenants\u2019 namespaces. Each request is authenticated with a unique API key.",
  },
  {
    question: "Can I use this for non-ecommerce businesses?",
    answer:
      "Yes. AgentPort supports real estate/rental marketplaces, custom REST APIs, MongoDB databases, and manual tool definitions for any domain.",
  },
  {
    question: "What happens when I hit my tool call limit?",
    answer:
      "Requests above your daily quota return a structured error that agents understand. You can upgrade your plan from the dashboard at any time.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-24 md:py-32 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Headline */}
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Frequently asked questions
        </motion.h2>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/5">
              {/* Question */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown size={20} className="text-text-secondary" />
                </motion.span>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" as const }}
                    className="overflow-hidden"
                  >
                    <p className="text-text-secondary pb-5 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
