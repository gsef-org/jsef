"use client";

import { Mail, GitBranch, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[#09090B] section">
      <div className="wrap">
        <div className="grid-12 items-start">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.jpg" alt="JSEF ロゴ" className="h-8 w-8 rounded-md block" />
              <span className="text-lg font-bold text-[#FAFAFA] tracking-tight">JSEF</span>
            </div>
            <p className="body text-[#A1A1AA] measure">
              日本学生エンジニア連盟（Japan Student Engineers Federation / JSEF）は、世界学生エンジニア連盟（GSEF）の日本地域連盟です。学生主体の技術連盟として、OSS 開発・ハッカソン・技術交流を推進しています。
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-5 space-y-6">
            <div>
              <h3 className="label mb-3 uppercase-reset text-[#FAFAFA]">リンク</h3>
              <ul className="space-y-3">
                <li>
                  <a href="https://github.com/orgs/jsef" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#10B981] transition-colors uppercase-reset">
                    <span className="icon"><GitBranch /></span> GitHub Organization
                  </a>
                </li>
                <li>
                  <a href="#faq" className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#10B981] transition-colors uppercase-reset">
                    <span className="icon icon--accent"><ShieldCheck /></span> 会則（Bylaws）
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="label mb-3 uppercase-reset text-[#FAFAFA]">お問い合わせ</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-[#A1A1AA] uppercase-reset">
                  <span className="icon"><Mail /></span> support@ryopc.org
                </li>
                <li className="flex items-center gap-2 text-sm text-[#A1A1AA] uppercase-reset">
                  <a href="https://ryopc.org" target="_blank" rel="noopener noreferrer" className="hover:text-[#10B981] transition-colors">GSEF グローバル本部</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="rule mt-16 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[#71717A] text-xs uppercase-reset">
          <p>© 2026 Japan Student Engineers Federation (JSEF) / Global Student Engineers Federation (GSEF).</p>
          <div className="flex items-center gap-4">
            <span>A Regional Chapter of GSEF</span>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#10B981]" /> ryopc.org 技術・ドメイン支援
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
