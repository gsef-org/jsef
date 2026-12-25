"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe, Users, ArrowRight, GitBranch } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#06b6d4]/40 bg-[#06b6d4]/10 text-[#06b6d4] text-xs font-semibold mb-6">
          <Globe className="w-3.5 h-3.5" />
          <span>🌐 Global Student Engineers Federation (GSEF) — Japan Chapter</span>
        </div>

        <h1 className="mt-2 mb-6 text-4xl md:text-6xl lg:text-7xl font-bold text-[#f8fafc] tracking-tight leading-[1.1]">
          年齢や肩書きを越え、<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] via-[#10b981] to-[#06b6d4]">
            日本の学生エンジニアが世界とつながる場所。
          </span>
        </h1>

        <p className="mb-8 max-w-2xl text-lg text-[#94a3b8] leading-relaxed">
          小学生から大学院生・高専生まで、満25歳以下の学生エンジニア・クリエイターが集う学生主体の連盟。グローバル本部 GSEF と連携し、OSS開発・ハッカソン・技術交流を推進します。
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="#membership">
            <Button variant="emerald" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
              <Users className="w-5 h-5" /> メンバーに応募する（GitHub）
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="https://gsef.example" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
            <Button variant="outline" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
              <GitBranch className="w-5 h-5" /> GSEF グローバル本部を見る
            </Button>
          </Link>
        </div>

        <div className="mt-12 flex items-center gap-3 text-xs text-[#475569]">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
            年齢・所属不問
          </span>
          <span className="w-px h-3 bg-[#06b6d4]/30" />
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            満25歳年度末まで
          </span>
          <span className="w-px h-3 bg-[#06b6d4]/30" />
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
            学生主体
          </span>
        </div>
      </div>
    </section>
  );
}
