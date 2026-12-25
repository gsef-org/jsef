"use client";

const rules = [
  {
    title: "学生過半数の理事会",
    en: "Student-majority Board",
    icon: "users",
    body:
      "理事の過半数は本会員から立候補・選出された学生が占め、学生主体の運営を法的に保証します。",
  },
  {
    title: "総会二段階議決",
    en: "Two-stage General Assembly",
    icon: "check-circle-2",
    body:
      "会則変更や除名などの重要事項は、理事会可決後に総会での議決を必須とするチェック＆バランスです。",
  },
  {
    title: "1週間自動凍結の緊急規約",
    en: "1-week Auto-expiry Emergency Rule",
    icon: "shield-alert",
    body:
      "セキュリティ等の緊急時は理事会決議で暫定規約を施行可能（7日後に自動失効）。恒久的な権力集中を防ぎます。",
  },
  {
    title: "巡回委員制度",
    en: "Patrol Committee",
    icon: "eye",
    body:
      "コミュニティの安全と秩序を守る現場モデレーター。問題の早期発見と対応を担います。",
  },
  {
    title: "段階的懲戒とリコール権",
    en: "Progressive Discipline & Recall",
    icon: "gavel",
    body:
      "軽微な違反の強制降格・除名（最低1か月の制限期間）、および総会全員一致による理事会総解任権。",
  },
];

export default function Governance() {
  return (
    <section id="governance" className="pt-24 pb-32">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f8fafc] mb-3">
            ガバナンス<span className="text-[#06b6d4]"> / Governance</span>
          </h2>
          <p className="text-xl text-[#10b981]/90 font-medium tracking-tight uppercase">
            Transparent & Democratic
          </p>
          <p className="mt-4 text-[#94a3b8] max-w-2xl mx-auto leading-relaxed">
            JSEF / GSEF 共通の先進的なガバナンスルール。学生主体・透明性・チェック＆バランスを重視しています。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {rules.map((rule) => (
            <article
              key={rule.title}
              className="rounded-xl border border-[#06b6d4]/15 bg-[#090d16]/60 p-6 hover:border-[#10b981]/40 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-[#06b6d4]/10 flex items-center justify-center text-[#06b6d4]">
                  <span className="text-[12px]">{rule.icon[0].toUpperCase()}</span>
                </div>
                <h3 className="text-lg font-bold text-[#f8fafc]">{rule.title}</h3>
              </div>
              <span className="text-xs text-[#06b6d4]/80 uppercase tracking-wider font-medium block mb-3">
                {rule.en}
              </span>
              <p className="text-[#94a3b8] text-sm leading-relaxed">{rule.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
