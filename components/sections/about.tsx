"use client";

export default function About() {
  return (
    <section id="about" className="section border-y border-[rgba(255,255,255,0.08)]">
      <div className="wrap">
        <div className="grid-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="h2 mb-4 measure">
              About<span className="text-accent"> JSEF</span>
            </h2>
            <p className="lead mb-10">
              私たちは、グローバル本部 GSEF の傘下・日本地域連盟として活動する学生主体の技術連盟です。
            </p>

            <div className="space-y-8">
              <div className="grid-12 items-start">
                <div className="lg:col-span-4">
                  <h3 className="h3 mb-2">JSEF のミッション</h3>
                  <p className="body">
                    年齢や所属学校に関係なく、コードの質と情熱で評価されるコミュニティをつくること。年齢や肩書きを越えて、学生同士が対等に開発・交流できる場を提供します。
                  </p>
                </div>
                <div className="lg:col-span-8 lg:col-start-5">
                  <h3 className="h3 mb-2">GSEF（グローバル本部）との関係</h3>
                  <p className="body mb-4">
                    GSEF（世界学生エンジニア連盟）は、世界中の学生エンジニアを統括する国際本部です。共通のガバナンス基盤と国際ネットワークを持ち、各地域連盟を支援します。
                  </p>
                  <p className="body mb-4">
                    JSEF（日本連盟）は、日本国内の学生エンジニア・クリエイターの活動拠点です。日本語での勉強会・プロジェクト推進と、世界基準の OSS 開発への橋渡しを担います。
                  </p>
                  <p className="body">
                    運営協力インフラとして、                    <a href="https://ryopc.org" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">ryopc.org</a> が技術・ドメイン支援を提供しています。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
