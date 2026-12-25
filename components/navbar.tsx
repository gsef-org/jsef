"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Menu,
  GitBranch,
} from "lucide-react";

const links = [
  { href: "#about", label: "概要", en: "About" },
  { href: "#activities", label: "活動内容", en: "Activities" },
  { href: "#membership", label: "会員制度", en: "Membership" },
  { href: "#governance", label: "ガバナンス", en: "Governance" },
  { href: "#faq", label: "よくある質問", en: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#06b6d4]/10 bg-[#090d16]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#10b981] flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-shadow">
              <span className="text-[10px] font-bold tracking-tighter text-[#090d16]">J</span>
            </div>
            <div className="text-left">
              <span className="text-xl font-bold text-[#f8fafc] tracking-tight">JSEF</span>
              <span className="text-[10px] text-[#06b6d4]/80 uppercase tracking-wider font-medium">
                Japan Student Engineers Federation
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-[#cbd5e1] hover:text-[#06b6d4] transition-colors group"
              >
                <span className="text-[#06b6d4]/60">{link.label}</span>
                <span className="text-[#64748b]/70">{link.en}</span>
              </Link>
            ))}
            <Link
              href="https://github.com/orgs/jsef"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3"
            >
              <Button variant="emerald" size="sm" className="flex items-center gap-1.5 whitespace-nowrap">
                <GitBranch className="w-4 h-4" /> 入会申請
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setOpen((o) => !o)} aria-label="メニューを開閉">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#06b6d4]/10 bg-[#090d16] px-4 pb-6">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-[#cbd5e1] hover:bg-[#0f172a] hover:text-[#06b6d4] transition-colors"
              >
                {link.label} <span className="ml-auto text-[#64748b]/70">{link.en}</span>
              </Link>
            ))}
            <Link
              href="https://github.com/orgs/jsef"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-[#e2e8f0] hover:bg-[#0f172a] transition-colors"
            >
              <GitBranch className="w-4 h-4" /> 入会申請（GitHub）
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
