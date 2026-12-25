"use client";

import { Mail, Globe, GitBranch, ShieldCheck, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#06b6d4]/10 bg-[#070b14]">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#10b981] flex items-center justify-center">
                <span className="text-[9px] font-bold tracking-tighter text-[#090d16]">J</span>
              </div>
              <span className="text-lg font-bold text-[#f8fafc]">JSEF</span>
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed max-w-xs">
              日本学生エンジニア連盟（Japan Student Engineers Federation / JSEF）は、世界学生エンジニア連盟（GSEF）の日本地域連盟です。学生主体の技術連盟として、OSS開発・ハッカソン・技術交流を推進しています。
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#f8fafc] uppercase tracking-wider text-[#06b6d4]/90">
              リンク
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="https://github.com/orgs/jsef" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#cbd5e1] hover:text-[#06b6d4] transition-colors">
                  <GitBranch className="w-4 h-4" /> GitHub Organization
                </a>
              </li>
              <li>
                <a href="#faq" className="flex items-center gap-2 text-sm text-[#cbd5e1] hover:text-[#06b6d4] transition-colors">
                  <Code2 className="w-4 h-4" /> 会則（Bylaws）
                </a>
              </li>
              <li>
                <a href="#faq" className="flex items-center gap-2 text-sm text-[#cbd5e1] hover:text-[#06b6d4] transition-colors">
                  <ShieldCheck className="w-4 h-4" /> 行動規範（Code of Conduct）
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#f8fafc] uppercase tracking-wider text-[#10b981]/90">
              お問い合わせ
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[#cbd5e1]">
                <Mail className="w-4 h-4 text-[#10b981]" /> support@ryopc.org
              </li>
              <li className="flex items-center gap-2 text-sm text-[#cbd5e1]">
                <Globe className="w-4 h-4 text-[#10b981]" /> プライバシー・セキュリティ窓口
              </li>
              <li className="flex items-center gap-2 text-sm text-[#cbd5e1]">
                <a href="https://gsef.example" target="_blank" rel="noopener noreferrer" className="hover:text-[#06b6d4] transition-colors">GSEF グローバル本部</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#06b6d4]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#64748b] text-xs">
            © 2026 Japan Student Engineers Federation (JSEF) / Global Student Engineers Federation (GSEF).
          </p>
          <div className="flex items-center gap-4 text-[#64748b] text-xs">
            <span>A Regional Chapter of GSEF</span>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#06b6d4]" /> ryopc.org 技術・ドメイン支援
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
