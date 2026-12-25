"use client";

import { cn } from "@/components/ui/cn";

const tiers = [
  {
    name: "本会員",
    en: "Regular Member",
    age: "満25歳年度末まで",
    desc:
      "主体的に開発・運営・制作に参画する学生。JSEF の核となるメンバーです。",
    perks: [
      "総会での議決権",
      "理事会への立候補権",
      "専用メールアドレス（希望アカウント名@ryopc.org）の付与申請権",
    ],
    highlight: true,
  },
  {
    name: "準会員",
    en: "Associate Member",
    age: "満25歳年度末まで",
    desc:
      "学習中の学生、デザイン・企画・広報などの非エンジニア学生。実績に応じて本会員へ昇格可能。",
    perks: [
      "コミュニティ・イベント・プロジェクトへの参加権",
      "理事会承認による本会員への昇格",
    ],
    highlight: false,
  },
  {
    name: "賛助会員",
    en: "Supporting Member",
    age: "26歳年度以降・法人・団体",
    desc:
      "活動を応援する社会人エンジニア、保護者、教員、企業・団体。メンター・技術助言・資源支援を提供。",
    perks: [
      "メンター・技術助言・資源支援",
      "顕著な貢献者は「賛助役員」に選任（議決権あり）",
    ],
    highlight: false,
  },
];

const badgeClass = (highlight: boolean) =>
  cn(
    "inline-block px-3 py-1 rounded-full text-xs font-bold border",
    highlight
      ? "bg-[#06b6d4]/20 text-[#06b6d4] border-[#06b6d4]/50"
      : "bg-[#1e293b]/50 text-[#94a3b8] border-[#06b6d4]/30",
  );

const cardClass = (highlight: boolean) =>
  cn(
    "rounded-2xl border p-8 flex flex-col",
    highlight
      ? "border-[#06b6d4] bg-gradient-to-br from-[#06b6d4]/10 to-[#10b981]/10 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
      : "border-[#06b6d4]/15 bg-[#090d16]/60",
  );

export default function Membership() {
  return (
    <section id="membership" className="pt-24 pb-32 bg-[#070b14]/50">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f8fafc] mb-3">
            会員制度・特典<span className="text-[#06b6d4]"> / Membership</span>
          </h2>
          <p className="text-xl text-[#10b981]/90 font-medium tracking-tight uppercase">
            Join our community
          </p>
          <p className="mt-4 text-[#94a3b8] max-w-xl mx-auto leading-relaxed">
            年齢基準：満25歳に達する日の属する年度の末日（3月31日）までが対象です。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <article key={tier.name} className={cardClass(tier.highlight)}>
              <div className="mb-4">
                <span className="text-xs font-bold text-[#06b6d4]/80 uppercase tracking-wider block mb-1">
                  {tier.age}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-[#f8fafc]">{tier.name}</span>
                  <span className="text-sm text-[#94a3b8]">{tier.en}</span>
                </div>
              </div>
              <p className="text-[#94a3b8] text-sm leading-relaxed mb-6 flex-1">
                {tier.desc}
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {tier.perks.map((p, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[#cbd5e1] text-sm leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 bg-[#06b6d4] shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <span className={badgeClass(tier.highlight)}>
                  {tier.highlight ? "おすすめ" : "参加可能"}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
