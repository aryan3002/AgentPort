"use client";

import { motion } from "framer-motion";
import { BookOpen, ArrowLeft, Bell } from "lucide-react";
import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background bg-grid flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Documentation</h1>
        <p className="text-text-secondary mb-8">
          Our documentation is coming soon. We&apos;re writing comprehensive
          guides for every connector, tool, and integration.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-sm font-medium hover:opacity-90 transition">
            <Bell className="w-4 h-4" />
            Notify me
          </button>
        </div>
      </motion.div>
    </div>
  );
}
