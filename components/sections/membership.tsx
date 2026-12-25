"use client";

export default function Membership() {
  return (
    <section id="membership" className="section border-y border-[rgba(255,255,255,0.08)]">
      <div className="wrap">
        <h2 className="h2 mb-4 measure">
          会員制度・特典<span className="text-[#10B981]"> / Membership</span>
        </h2>
        <p className="lead mb-4 measure">
          年齢基準：満25歳に達する日の属する年度の末日（3 月 31 日）までが対象です。
        </p>

        <div className="overflow-hidden">
          <table className="table-ledger">
            <thead>
              <tr>
                <th className="text-left">項目</th>
                <th className="text-right">本会員<br /><span className="text-xs font-normal text-[#71717A] uppercase-reset">Regular Member</span></th>
                <th className="text-right">準会員<br /><span className="text-xs font-normal text-[#71717A] uppercase-reset">Associate Member</span></th>
                <th className="text-right">賛助会員<br /><span className="text-xs font-normal text-[#71717A] uppercase-reset">Supporting Member</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>年齢基準</td>
                <td className="text-right">満 25 歳年度末まで</td>
                <td className="text-right">満 25 歳年度末まで</td>
                <td className="text-right">26 歳年度以降・法人・団体</td>
              </tr>
              <tr>
                <td>対象</td>
                <td className="text-right text-[#10B981]">
                  主体的に開発・運営・制作に参画する学生
                </td>
                <td className="text-right">
                  学習中の学生、デザイン・企画・広報など非エンジニア学生
                </td>
                <td className="text-right">
                  活動を応援する社会人・保護者・教員・企業・団体
                </td>
              </tr>
              <tr>
                <td>議決権</td>
                <td className="text-right">○</td>
                <td className="text-right text-[#71717A]">×</td>
                <td className="text-right">○（賛助役員）</td>
              </tr>
              <tr>
                <td>理事会への立候補</td>
                <td className="text-right">○</td>
                <td className="text-right text-[#71717A]">×</td>
                <td className="text-right text-[#71717A]">×</td>
              </tr>
              <tr>
                <td>@ryopc.org メール</td>
                <td className="text-right text-[#10B981]">○ 付与申請権</td>
                <td className="text-right text-[#71717A]">×</td>
                <td className="text-right text-[#71717A]">×</td>
              </tr>
              <tr>
                <td>参加費用</td>
                <td className="text-right">無料</td>
                <td className="text-right">無料</td>
                <td className="text-right">要相談</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-10 body">
          準会員は実績に応じて理事会承認により本会員へ昇格可能です。賛助会員のうち顕著な貢献があった方は、議決権を持つ「賛助役員」に選任される制度があります。
        </p>
      </div>
    </section>
  );
}
