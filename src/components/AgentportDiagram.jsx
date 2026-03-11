"use client";

import { useState, useEffect } from "react";

const FEATURES = [
  {
    id: "webmcp",
    label: "WebMCP",
    desc: "Browser-native agent tools via Chrome's WebMCP standard",
    status: "live",
    angle: 270,
    icon: "🌐",
    color: "#00D4AA",
    glow: "rgba(0,212,170,0.3)",
  },
  {
    id: "productfeed",
    label: "Product Feed MCP",
    desc: "Structured catalog ingestion from any product feed or API",
    status: "coming",
    angle: 342,
    icon: "📦",
    color: "#6C8EEF",
    glow: "rgba(108,142,239,0.3)",
  },
  {
    id: "checkout",
    label: "Checkout MCP",
    desc: "Cart, shipping & order management for AI agents",
    status: "coming",
    angle: 54,
    icon: "🛒",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.3)",
  },
  {
    id: "payments",
    label: "Payments MCP",
    desc: "PCI-compliant payment flows via merchant's existing PSP",
    status: "coming",
    angle: 126,
    icon: "💳",
    color: "#EF6C6C",
    glow: "rgba(239,108,108,0.3)",
  },
  {
    id: "agentsim",
    label: "Agent Sim",
    desc: "Test & simulate AI agent interactions before production",
    status: "coming",
    angle: 198,
    icon: "🧪",
    color: "#A78BFA",
    glow: "rgba(167,139,250,0.3)",
  },
];

function getPos(angle, radius) {
  const rad = (angle * Math.PI) / 180;
  return { x: Math.cos(rad) * radius, y: Math.sin(rad) * radius };
}

export default function AgentportDiagram() {
  const [hovered, setHovered] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(0);

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
    const interval = setInterval(() => setPulsePhase((p) => (p + 1) % 360), 50);
    return () => clearInterval(interval);
  }, []);

  const radius = 200;
  const cx = 400;
  const cy = 400;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0E1A",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Satoshi', 'DM Sans', sans-serif",
        overflow: "hidden",
        position: "relative",
        padding: "40px 20px",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      {/* Radial glow behind center */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,170,0.06) 0%, rgba(108,142,239,0.03) 40%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* Title */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 50,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 6,
            color: "#00D4AA",
            fontFamily: "'Space Mono', monospace",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Making any website agent-ready
        </div>
      </div>

      {/* Main SVG Diagram */}
      <div
        style={{
          position: "relative",
          width: 800,
          height: 800,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "scale(1)" : "scale(0.9)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
        }}
      >
        <svg
          viewBox="0 0 800 800"
          width="800"
          height="800"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            {FEATURES.map((f) => (
              <linearGradient
                key={`grad-${f.id}`}
                id={`grad-${f.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={f.color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={f.color} stopOpacity="0.2" />
              </linearGradient>
            ))}
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Orbital ring */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          {/* Connection lines */}
          {FEATURES.map((f, i) => {
            const pos = getPos(f.angle, radius);
            const isHov = hovered === f.id;
            return (
              <g key={`line-${f.id}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + pos.x}
                  y2={cy + pos.y}
                  stroke={isHov ? f.color : "rgba(255,255,255,0.08)"}
                  strokeWidth={isHov ? 2 : 1}
                  strokeDasharray={f.status === "live" ? "none" : "6 4"}
                  style={{ transition: "all 0.4s ease" }}
                />
                {/* Animated dot on line for live feature */}
                {f.status === "live" && (
                  <circle
                    cx={cx + pos.x * (0.3 + 0.4 * Math.abs(Math.sin(pulsePhase * 0.03)))}
                    cy={cy + pos.y * (0.3 + 0.4 * Math.abs(Math.sin(pulsePhase * 0.03)))}
                    r="3"
                    fill={f.color}
                    opacity="0.8"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Center Hub */}
        <div
          style={{
            position: "absolute",
            left: cx - 85,
            top: cy - 85,
            width: 170,
            height: 170,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #0D1326 0%, #131B3A 100%)",
            border: "2px solid rgba(0,212,170,0.25)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `
              0 0 40px rgba(0,212,170,0.1),
              0 0 80px rgba(0,212,170,0.05),
              inset 0 1px 0 rgba(255,255,255,0.05)
            `,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#FFFFFF",
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: -0.5,
            }}
          >
            Agentport
          </div>
          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Space Mono', monospace",
              letterSpacing: 2,
              textTransform: "uppercase",
              marginTop: 4,
            }}
          >
            .dev
          </div>
          <div
            style={{
              width: 40,
              height: 1,
              background: "linear-gradient(90deg, transparent, rgba(0,212,170,0.4), transparent)",
              margin: "8px 0",
            }}
          />
          <div
            style={{
              fontSize: 9,
              color: "rgba(255,255,255,0.35)",
              fontFamily: "'Space Mono', monospace",
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            WebMCP as a Service
          </div>
        </div>

        {/* Feature Nodes */}
        {FEATURES.map((f, i) => {
          const pos = getPos(f.angle, radius);
          const isHov = hovered === f.id;
          const isLive = f.status === "live";
          const nodeX = cx + pos.x - 72;
          const nodeY = cy + pos.y - 48;

          return (
            <div
              key={f.id}
              onMouseEnter={() => setHovered(f.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "absolute",
                left: nodeX,
                top: nodeY,
                width: 144,
                cursor: "pointer",
                opacity: mounted ? 1 : 0,
                transform: mounted
                  ? isHov
                    ? "scale(1.08)"
                    : "scale(1)"
                  : "scale(0.8)",
                transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.1}s`,
                zIndex: isHov ? 20 : 5,
              }}
            >
              {/* Card */}
              <div
                style={{
                  background: isHov
                    ? `linear-gradient(135deg, ${f.color}15 0%, #131B3A 100%)`
                    : "linear-gradient(135deg, #0F1528 0%, #131B3A 100%)",
                  border: `1px solid ${isHov ? f.color + "60" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: 16,
                  padding: "16px 14px",
                  textAlign: "center",
                  boxShadow: isHov
                    ? `0 8px 32px ${f.glow}, 0 0 0 1px ${f.color}20`
                    : "0 4px 16px rgba(0,0,0,0.3)",
                  transition: "all 0.4s ease",
                }}
              >
                {/* Icon */}
                <div style={{ fontSize: 24, marginBottom: 8 }}>{f.icon}</div>

                {/* Label */}
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: isHov ? f.color : "#E2E8F0",
                    fontFamily: "'DM Sans', sans-serif",
                    marginBottom: 6,
                    transition: "color 0.3s ease",
                  }}
                >
                  {f.label}
                </div>

                {/* Status Badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "3px 10px",
                    borderRadius: 20,
                    fontSize: 10,
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: 700,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    background: isLive ? `${f.color}18` : "rgba(255,255,255,0.04)",
                    color: isLive ? f.color : "rgba(255,255,255,0.3)",
                    border: `1px solid ${isLive ? f.color + "30" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  {isLive && (
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: f.color,
                        boxShadow: `0 0 6px ${f.color}`,
                        display: "inline-block",
                        animation: "pulse 2s infinite",
                      }}
                    />
                  )}
                  {isLive ? "Live" : "Coming Soon"}
                </div>

                {/* Description on hover */}
                <div
                  style={{
                    maxHeight: isHov ? 60 : 0,
                    opacity: isHov ? 1 : 0,
                    overflow: "hidden",
                    transition: "all 0.4s ease",
                    fontSize: 11,
                    color: "rgba(255,255,255,0.45)",
                    fontFamily: "'DM Sans', sans-serif",
                    lineHeight: 1.4,
                    marginTop: isHov ? 8 : 0,
                  }}
                >
                  {f.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom tagline */}
      <div
        style={{
          textAlign: "center",
          marginTop: 40,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s",
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.3)",
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: 0.5,
          }}
        >
          One integration → WebMCP + Backend MCP + UCP
        </div>
        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.2)",
            fontFamily: "'Space Mono', monospace",
            marginTop: 8,
            letterSpacing: 1,
          }}
        >
          agentport.dev
        </div>
      </div>

      {/* Outputs row */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginTop: 32,
          opacity: mounted ? 1 : 0,
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s",
        }}
      >
        {[
          { label: "WebMCP", sub: "Browser Agents", color: "#00D4AA" },
          { label: "Backend MCP", sub: "ChatGPT · Claude · Gemini", color: "#6C8EEF" },
          { label: "UCP", sub: "Google Commerce", color: "#F59E0B" },
        ].map((o) => (
          <div
            key={o.label}
            style={{
              padding: "10px 20px",
              border: `1px solid ${o.color}25`,
              borderRadius: 10,
              background: `${o.color}08`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: o.color,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {o.label}
            </div>
            <div
              style={{
                fontSize: 10,
                color: "rgba(255,255,255,0.3)",
                fontFamily: "'Space Mono', monospace",
                marginTop: 2,
              }}
            >
              {o.sub}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
