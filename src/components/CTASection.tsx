"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section id="cta" className="py-24 md:py-32">
      <motion.div
        className="bg-gradient-to-r from-[#7C3AED]/10 via-[#4F46E5]/5 to-[#06B6D4]/10 rounded-3xl mx-4 md:mx-8 py-20 px-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            The AI agent economy is here.{" "}
            <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
              Is your business in it?
            </span>
          </motion.h2>

          {/* Sub */}
          <motion.p
            className="text-text-secondary text-lg text-center max-w-2xl mx-auto mt-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Most websites are invisible to AI agents today. In 12 months,
            that&apos;s a 40% traffic problem. AgentPort fixes it in 5 minutes.
          </motion.p>

          {/* Email form */}
          <motion.form
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your business email"
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex-1 focus:border-[#7C3AED]/50 outline-none text-white placeholder:text-text-muted transition-colors"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] rounded-xl px-6 py-3 font-semibold whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer"
            >
              Get early access &rarr;
            </button>
          </motion.form>

          {/* Social proof */}
          <p className="text-sm text-text-muted mt-4 text-center">
            Join 200+ merchants on the early access waitlist.
          </p>
          <p className="text-xs text-text-muted mt-2 text-center">
            &#x1F512; No spam. Magic link only. Cancel anytime.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
