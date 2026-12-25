"use client";

import Link from "next/link";
import { GitBranch } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative z-10 section">
      <div className="wrap">
        <div className="grid-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono text-[20px] font-bold text-[#10B981]">&gt;_</span>
              <span className="text-xs font-medium text-[#10B981]/80 uppercase-reset tracking-wider">
                jsef — japan chapter
              </span>
            </div>

            <h1 className="h1 mb-6 measure">
              年齢や肩書きを越え、<br />
              <span className="text-[#10B981]">日本の学生エンジニアが世界とつながる場所。</span>
            </h1>

            <p className="lead mb-10">
              小学生から大学院生・高専生まで、満25歳以下の学生エンジニア・クリエイターが集う学生主体の連盟。グローバル本部 GSEF と連携し、OSS 開発・ハッカソン・技術交流を推進します。
            </p>

            <div className="btn-row">
              <Link href="#membership" className="btn btn--primary flex items-center justify-center gap-2 w-full sm:w-auto">
                <span className="icon icon--accent"><GitBranch /></span>
                メンバーに応募する（GitHub）
              </Link>
              <Link href="https://gsef.ryopc.org" target="_blank" rel="noopener noreferrer" className="btn btn--secondary flex items-center justify-center gap-2 w-full sm:w-auto">
                <span className="icon"><GitBranch /></span>
                GSEF グローバル本部を見る
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="terminal">
              <div className="terminal__bar">
                <div className="terminal__dots">
                  <span className="terminal__dot terminal__dot--red" />
                  <span className="terminal__dot terminal__dot--yellow" />
                  <span className="terminal__dot terminal__dot--green" />
                </div>
                <span className="terminal__branch">jsef · main</span>
              </div>
              <div className="terminal__body">
                <div className="terminal__line">
                  <span className="terminal__prompt">$</span>
                  <span className="terminal__cmd">jsef governance --status</span>
                </div>
                <div className="terminal__out terminal__ok">
                  学生過半数の理事会 — 有効
                </div>
                <div className="terminal__out terminal__ok">
                  総会二段階議決 — 有効
                </div>
                <div className="terminal__out terminal__ok">
                  1週間自動凍結の緊急規約 — 有効
                </div>
                <div className="terminal__out">
                  巡回委員制度 — 配備済
                </div>
                <div className="terminal__out">
                  段階的懲戒とリコール権 — 有効
                </div>
                <div className="terminal__line mt-8">
                  <span className="terminal__prompt">$</span>
                  <span className="terminal__cmd">ls organization</span>
                </div>
                <div className="terminal__out">github.com/orgs/jsef</div>
                <div className="terminal__out">Japan Student Engineers Federation</div>
                <div className="terminal__out">A Regional Chapter of GSEF</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
