import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgentPort — MCP Infrastructure-as-a-Service",
  description:
    "Convert your Shopify store, product catalog, or custom API into AI agent-ready MCP tools in 5 minutes. Works with Claude, ChatGPT, Chrome AI, and Google AI Mode.",
  metadataBase: new URL("https://agentport.dev"),
  openGraph: {
    title: "AgentPort — MCP Infrastructure-as-a-Service",
    description:
      "Convert your Shopify store, product catalog, or custom API into AI agent-ready MCP tools in 5 minutes.",
    url: "https://agentport.dev",
    siteName: "AgentPort",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentPort — MCP Infrastructure-as-a-Service",
    description:
      "Convert your Shopify store, product catalog, or custom API into AI agent-ready MCP tools in 5 minutes.",
  },
  alternates: {
    canonical: "https://agentport.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
