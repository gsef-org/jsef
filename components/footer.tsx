"use client";

import Image from "next/image";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-base section">
      <div className="wrap">
        <div className="grid-12 items-start">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo.jpg" alt="JSEF ロゴ" width={32} height={32} className="h-8 w-8 rounded-md block" />
              <span className="text-lg font-bold text-primary tracking-tight">JSEF</span>
            </div>
            <p className="body text-secondary measure">
              日本学生エンジニア連盟（Japan Student Engineers Federation / JSEF）は、世界学生エンジニア連盟（GSEF）の日本地域連盟です。学生主体の技術連盟として、OSS 開発・ハッカソン・技術交流を推進しています。
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 mt-8 lg:mt-0">
            <p className="body text-muted measure max-w-[42ch]">
              <span className="icon"><Mail /></span> support@ryopc.org
              &nbsp;·&nbsp;
              <a href="https://ryopc.org" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline uppercase-reset">ryopc.org 技術・ドメイン支援</a>
            </p>
          </div>
        </div>

        <hr className="rule mt-16 mb-8" />

        <div className="text-muted text-xs uppercase-reset">
          <p>© 2026 japan student engineers federation (jsef) / global student engineers federation (gsef).</p>
          <p className="mt-2">a regional chapter of gsef · ryopc.org 技術・ドメイン支援</p>
        </div>
      </div>
    </footer>
  );
}
