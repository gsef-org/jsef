"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, GitBranch } from "lucide-react";

const links = [
  { href: "#about", label: "概要", en: "About" },
  { href: "#activities", label: "活動内容", en: "Activities" },
  { href: "#membership", label: "会員制度", en: "Membership" },
  { href: "#governance", label: "ガバナンス", en: "Governance" },
  { href: "#faq", label: "よくある質問", en: "FAQ" },
  { href: "/new-year", label: "謹賀新年", en: "New Year" },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <a className="skip-link" href="#top">
        コンテンツへスキップ
      </a>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-base">
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            <Link href="/" className="flex items-center gap-3 group">
              <Image src="/logo.jpg" alt="JSEF ロゴ" width={36} height={36} className="h-9 w-9 rounded-md block" />
              <div className="text-left">
                <span className="text-xl font-bold text-primary tracking-tight">JSEF</span>
                <span className="text-[10px] text-muted">Japan Student Engineers Federation</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-muted hover:text-accent transition-colors group"
                >
                  <span className="uppercase-reset">{link.label}</span>
                  <span className="text-muted/80 uppercase-reset">{link.en}</span>
                </Link>
              ))}
              <Link
                href="https://github.com/gsef-org/.github/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3"
              >
                <Button variant="primary" size="sm" className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="icon icon--accent"><GitBranch /></span>
                  入会申請
                </Button>
              </Link>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => setOpen((o) => !o)} aria-label="メニューを開閉">
                <span className="icon"><Menu /></span>
              </Button>
            </div>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-border bg-base px-4 pb-6">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium text-muted hover:bg-surface hover:text-accent transition-colors"
                >
                  {link.label} <span className="ml-auto text-muted/70">{link.en}</span>
                </Link>
              ))}
              <Link
                href="https://github.com/gsef-org/.github/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium text-primary hover:bg-surface transition-colors"
              >
                <span className="icon icon--accent"><GitBranch /></span> 入会申請（GitHub）
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
