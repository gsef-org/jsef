"use client";

const rules = [
  {
    number: "01",
    title: "学生過半数の理事会",
    en: "Student-majority board",
    body:
      "理事の過半数は本会員から立候補・選出された学生が占め、学生主体の運営を法的に保証します。",
  },
  {
    number: "02",
    title: "総会二段階議決",
    en: "Two-stage general assembly",
    body:
      "会則変更や除名などの重要事項は、理事会可決後に総会での議決を必須とするチェックアンドバランスです。",
  },
  {
    number: "03",
    title: "1週間自動凍結の緊急規約",
    en: "1-week auto-expiry emergency rule",
    body:
      "セキュリティ等の緊急時は理事会決議で暫定規約を施行可能（7 日後に自動失効）。恒久的な権力集中を防ぎます。",
  },
  {
    number: "04",
    title: "巡回委員制度",
    en: "Patrol committee",
    body:
      "コミュニティの安全と秩序を守る現場モデレーター。問題の早期発見と対応を担います。",
  },
  {
    number: "05",
    title: "段階的懲戒とリコール権",
    en: "Progressive discipline and recall",
    body:
      "軽微な違反の強制降格・除名（最低 1 か月の制限期間）、および総会の有効投票（対象理事を除く）全員一致による理事会総解任権。",
  },
];

export default function Governance() {
  return (
    <section id="governance" className="section">
      <div className="wrap">
        <h2 className="h2 mb-4 measure">
          ガバナンス<span className="text-[#10B981]"> / Governance</span>
        </h2>
        <p className="lead mb-12 measure">
          JSEF / GSEF 共通の先進的なガバナンスルール。学生主体・透明性・チェックアンドバランスを重視しています。
        </p>

        <div className="space-y-10">
          {rules.map((rule) => (
            <div key={rule.number} className="border-l border-[rgba(16,185,129,0.2)] pl-6 py-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-mono text-[14px] font-bold text-[#10B981] uppercase-reset">
                  {rule.number}
                </span>
                <h3 className="h3">{rule.title}</h3>
                <span className="ml-auto text-[11px] text-[#71717A] uppercase-reset tracking-wider">
                  {rule.en}
                </span>
              </div>
              <p className="body">{rule.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
