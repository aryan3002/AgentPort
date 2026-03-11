"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Chat message types & data                                                  */
/* -------------------------------------------------------------------------- */

type MessageType = "user" | "assistant" | "tool";

interface ChatMessage {
  id: number;
  type: MessageType;
  text: string;
  delay: number; // ms to wait before showing this message
}

const chatMessages: ChatMessage[] = [
  {
    id: 1,
    type: "user",
    text: "Find me 2BHK in Koramangala under 25k",
    delay: 800,
  },
  {
    id: 2,
    type: "tool",
    text: "Calling search_properties...",
    delay: 1200,
  },
  {
    id: 3,
    type: "tool",
    text: "Calling compare_properties...",
    delay: 1000,
  },
  {
    id: 4,
    type: "assistant",
    text: "Here are 3 verified options in Koramangala under \u20B925,000...",
    delay: 1200,
  },
  {
    id: 5,
    type: "assistant",
    text: "Want me to book a visit for Saturday morning?",
    delay: 1000,
  },
  {
    id: 6,
    type: "user",
    text: "Yes, Saturday 10am",
    delay: 1200,
  },
  {
    id: 7,
    type: "tool",
    text: "Calling schedule_visit...",
    delay: 1000,
  },
  {
    id: 8,
    type: "assistant",
    text: "Done! Visit booked at Sunshine Apartments, Saturday 10am. \u2713",
    delay: 1200,
  },
];

/* -------------------------------------------------------------------------- */
/*  Stats data                                                                 */
/* -------------------------------------------------------------------------- */

const stats = [
  { value: "6", label: "MCP tools deployed" },
  { value: "0", label: "lines of code" },
  { value: "1", label: "Working visit booking" },
];

/* -------------------------------------------------------------------------- */
/*  Chat message component                                                     */
/* -------------------------------------------------------------------------- */

const messageVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15 },
  },
};

function ChatBubble({ message }: { message: ChatMessage }) {
  if (message.type === "user") {
    return (
      <motion.div
        variants={messageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex justify-end"
      >
        <div className="bg-[#7C3AED]/20 border border-[#7C3AED]/20 rounded-2xl px-4 py-3 max-w-[80%]">
          <p className="text-sm text-white">{message.text}</p>
        </div>
      </motion.div>
    );
  }

  if (message.type === "tool") {
    return (
      <motion.div
        variants={messageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex justify-center"
      >
        <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 flex items-center gap-2">
          <span className="inline-block w-3 h-3 border-2 border-[#06B6D4] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-[#06B6D4]">
            {message.text}
          </span>
        </div>
      </motion.div>
    );
  }

  // assistant
  return (
    <motion.div
      variants={messageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex justify-start"
    >
      <div className="bg-white/5 border border-white/5 rounded-2xl px-4 py-3 max-w-[85%]">
        <p className="text-sm text-text-secondary">{message.text}</p>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chat mockup component                                                      */
/* -------------------------------------------------------------------------- */

function ChatMockup() {
  const [visibleCount, setVisibleCount] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scheduleNext = useCallback(() => {
    if (visibleCount < chatMessages.length) {
      const nextMessage = chatMessages[visibleCount];
      timeoutRef.current = setTimeout(() => {
        setVisibleCount((c) => c + 1);
      }, nextMessage.delay);
    } else {
      // All messages shown; pause then reset
      timeoutRef.current = setTimeout(() => {
        setVisibleCount(0);
      }, 3000);
    }
  }, [visibleCount]);

  useEffect(() => {
    scheduleNext();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [scheduleNext]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleCount]);

  return (
    <div className="bg-[#0D1117] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161B22] border-b border-white/5">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs text-text-muted font-mono">Claude</span>
      </div>

      {/* Chat body */}
      <div
        ref={containerRef}
        className="p-4 sm:p-5 space-y-3 min-h-[380px] max-h-[440px] overflow-y-auto"
      >
        <AnimatePresence mode="sync">
          {chatMessages.slice(0, visibleCount).map((msg) => (
            <ChatBubble key={`${msg.id}-${visibleCount > chatMessages.length ? 'reset' : 'show'}`} message={msg} />
          ))}
        </AnimatePresence>

        {/* Typing indicator when waiting for next message */}
        {visibleCount > 0 && visibleCount < chatMessages.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white/5 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CaseStudySection                                                           */
/* -------------------------------------------------------------------------- */

export default function CaseStudySection() {
  return (
    <section id="case-study" className="py-24 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1.5 text-sm text-green-400 font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            POC &middot; Live on AgentPort
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Live proof:{" "}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            CribLiv
          </span>
          , India&apos;s first AI-native rental marketplace
        </motion.h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-text-secondary leading-relaxed mb-8">
              CribLiv is a verified rental marketplace in Bangalore. Using
              AgentPort, they deployed six MCP tools that let AI agents search
              listings, compare properties, check availability, and book visits
              &mdash; without writing a single line of integration code.
            </p>

            {/* Blockquote */}
            <blockquote className="border-l-4 border-[#7C3AED] pl-4 italic text-text-secondary mb-8">
              &ldquo;A tenant told Claude: &lsquo;Find me a verified 2BHK in
              Koramangala under &#8377;25,000 with AC and parking.&rsquo; The
              agent called search_properties &rarr; get_property_details &rarr;
              compare_properties &rarr; schedule_visit. A visit was booked.
              Nothing else needed.&rdquo;
            </blockquote>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-text-secondary mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column - Chat mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <ChatMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
