"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface PricingTier {
  name: string;
  label: string;
  price: string;
  priceSuffix?: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  cta: string;
  ctaStyle: "primary" | "ghost";
}

const tiers: PricingTier[] = [
  {
    name: "FREE",
    label: "Explorer",
    price: "$0",
    priceSuffix: "/month",
    badge: "No credit card",
    features: [
      "1 tenant (1 business)",
      "1,000 tool calls / day",
      "Shopify + Feed connectors",
      "MCP endpoint",
      "WebMCP script",
      "UCP profile",
      "Community support",
    ],
    cta: "Start free \u2192",
    ctaStyle: "primary",
  },
  {
    name: "PRO",
    label: "Builder",
    price: "$49",
    priceSuffix: "/month",
    highlighted: true,
    features: [
      "3 tenants",
      "10,000 tool calls / day",
      "All connectors (incl. MongoDB + Custom API)",
      "Priority support",
      "Analytics dashboard",
      "Custom tool builder",
      "Visit requests (real estate)",
    ],
    cta: "Start 14-day trial \u2192",
    ctaStyle: "primary",
  },
  {
    name: "ENTERPRISE",
    label: "Scale",
    price: "Custom",
    features: [
      "Unlimited tenants",
      "Unlimited tool calls",
      "Custom connectors",
      "Dedicated infrastructure",
      "SLA + uptime guarantee",
      "White-label option",
      "Dedicated support",
    ],
    cta: "Contact us \u2192",
    ctaStyle: "ghost",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Headline */}
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Simple pricing.{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            Generous free tier.
          </span>
        </motion.h2>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative bg-[#0F0F0F] rounded-2xl p-8 flex flex-col ${
                tier.highlighted
                  ? "border border-[#7C3AED]/40 glow-violet"
                  : "border border-white/5"
              }`}
            >
              {/* Most popular badge */}
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#7C3AED] text-white text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Tier label */}
              <p className="text-xs uppercase tracking-wider text-text-muted mb-1">
                {tier.name}
              </p>
              <h3 className="text-xl font-semibold mb-4">{tier.label}</h3>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-5xl font-bold">{tier.price}</span>
                {tier.priceSuffix && (
                  <span className="text-text-muted">{tier.priceSuffix}</span>
                )}
              </div>

              {/* No credit card badge */}
              {tier.badge && (
                <span className="inline-flex self-start text-xs bg-white/5 rounded-full px-3 py-1 mb-6 text-text-secondary">
                  {tier.badge}
                </span>
              )}

              {!tier.badge && <div className="mb-6" />}

              {/* Features */}
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-text-secondary"
                  >
                    <Check
                      size={16}
                      className="text-text-secondary shrink-0 mt-0.5"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {tier.ctaStyle === "primary" ? (
                <a
                  href="#"
                  className="w-full py-3 bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] rounded-xl font-semibold hover:opacity-90 transition-opacity text-center block"
                >
                  {tier.cta}
                </a>
              ) : (
                <a
                  href="#"
                  className="w-full py-3 border border-white/10 bg-transparent hover:bg-white/5 rounded-xl font-semibold transition-colors text-center block"
                >
                  {tier.cta}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-text-secondary mt-8">
          All plans include MCP + WebMCP + UCP &mdash; three protocols, zero
          extra cost.
        </p>
      </div>
    </section>
  );
}
