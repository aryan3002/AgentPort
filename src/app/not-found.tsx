"use client";

import { motion } from "framer-motion";
import { Bot, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background bg-grid flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] flex items-center justify-center mx-auto mb-6">
          <Bot className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-6xl font-bold mb-2">404</h1>
        <p className="text-xl font-semibold mb-2">
          The agent couldn&apos;t find this page
        </p>
        <p className="text-text-secondary mb-8">
          Even our best AI agents couldn&apos;t locate what you&apos;re looking
          for. It might have been moved or doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-sm font-medium hover:opacity-90 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Go home
        </Link>
      </motion.div>
    </div>
  );
}
