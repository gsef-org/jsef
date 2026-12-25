"use client";

import { ShieldCheck, Globe, Network, Link as LinkIcon } from "lucide-react";

const items = [
  {
    title: "JSEF のミッション",
    en: "Mission",
    icon: ShieldCheck,
    body:
      "年齢や所属学校に関係なく、コードの質と情熱で評価されるコミュニティをつくること。年齢や肩書きを越えて、学生同士が対等に開発・交流できる場を提供します。",
  },
  {
    title: "GSEF（グローバル本部）",
    en: "GSEF Global HQ",
    icon: Globe,
    body:
      "世界中の学生エンジニアを統括する国際本部。共通ガバナンス基盤と国際ネットワークを提供し、各地域連盟を支援します。",
  },
  {
    title: "JSEF（日本連盟）",
    en: "JSEF Japan Chapter",
    icon: Network,
    body:
      "日本国内の学生エンジニア・クリエイターの活動拠点。日本語での勉強会・プロジェクト推進と、世界基準のOSS開発への橋渡しを担います。",
  },
  {
    title: "運営協力インフラ",
    en: "Infrastructure Support",
    icon: LinkIcon,
    body:
      "ryopc.org による技術・ドメイン支援のもと、安定した活動基盤とデジタルアイデンティティ（@ryopc.org メール等）を提供します。",
  },
];

export default function About() {
  return (
    <section id="about" className="pt-24 pb-32 bg-[#070b14]/50">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f8fafc] mb-3">
            About<span className="text-[#06b6d4]"> JSEF</span>
          </h2>
          <p className="text-xl text-[#06b6d4]/90 font-medium tracking-tight uppercase">
            私たちについて / About JSEF
          </p>
          <p className="mt-4 text-[#94a3b8] max-w-2xl mx-auto leading-relaxed">
            JSEF は、グローバル本部 GSEF の傘下・日本地域連盟として活動する学生主体の技術連盟です。
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#06b6d4]/15 bg-[#090d16]/60 p-6 hover:border-[#06b6d4]/50 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#06b6d4]/10 flex items-center justify-center text-[#06b6d4] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#f8fafc] mb-2">
                  {item.title}
                </h3>
                <span className="text-xs text-[#06b6d4]/80 uppercase tracking-wider font-medium block mb-3">
                  {item.en}
                </span>
                <p className="text-[#94a3b8] text-sm leading-relaxed">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
