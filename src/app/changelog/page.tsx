"use client";

import { motion } from "framer-motion";
import { ScrollText, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-background bg-grid flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] flex items-center justify-center mx-auto mb-6">
          <ScrollText className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Changelog</h1>
        <p className="text-text-secondary mb-8">
          We&apos;re shipping fast. The changelog will be updated as we roll out
          new connectors, features, and improvements.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
      </motion.div>
    </div>
  );
}
