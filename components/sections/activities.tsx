"use client";

const activities = [
  {
    title: "OSS 共同開発",
    en: "OSS Collaborative Development",
    body:
      "GitHub を中心としたオープンソースソフトウェア・Web ツールの企画・開発。世界に向けたプロダクトを学生の手でつくります。",
  },
  {
    title: "技術交流・ハッカソン",
    en: "Tech Exchange & Hackathon",
    body:
      "オンライン LT 会、コードレビュー会、世代を超えたチーム開発。知見を共有し合い、実践的な開発力を養います。",
  },
  {
    title: "非エンジニアとの共創",
    en: "Co-creation Beyond Engineering",
    body:
      "UI/UX デザイン、ドキュメント作成、企画・広報など多様なスキルの融合。エンジニア以外の学生も参加できる場です。",
  },
  {
    title: "グローバル連携",
    en: "Global Collaboration",
    body:
      "GSEF 本部を通じた海外の学生開発者との交流・国際プロジェクト参画。世界と繋がる経験を提供します。",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="section">
      <div className="wrap">
        <h2 className="h2 mb-4 measure">
          主な活動内容<span className="text-[#10B981]"> / Activities</span>
        </h2>
        <p className="lead mb-12 measure">
          学生主体の技術連盟として、OSS 開発からハッカソン、グローバル連携まで多様な活動を展開しています。
        </p>

        <div className="space-y-10">
          {activities.map((activity, i) => (
            <div
              key={activity.title}
              className={`grid-12 items-baseline border-b border-[rgba(255,255,255,0.06)] ${i === 1 ? 'pb-16 pt-6' : 'pb-12'} last:border-0 last:pb-0`}
            >
              <div className="lg:col-span-3 text-right lg:text-left">
                <span className="font-mono text-xs text-[#71717A] uppercase-reset tracking-wider">
                  {i + 1}
                </span>
              </div>
              <div className="lg:col-span-4 lg:col-start-4">
                <h3 className="h3 mb-2">{activity.title}</h3>
                <span className="text-xs text-accent/80 uppercase-reset tracking-wider block mb-3">
                  {activity.en}
                </span>
                <p className="body">{activity.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
