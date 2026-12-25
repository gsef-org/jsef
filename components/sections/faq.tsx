"use client";

import { useState } from "react";

const faqs = [
  {
    q: "小学生や中学生でも本会員になれますか？",
    a:
      "はい、満25歳に達する日の属する年度の末日（3 月 31 日）までであれば、年齢・学年を問わず対等に活動できます。",
  },
  {
    q: "プログラミング初心者やデザイナーでも参加できますか？",
    a:
      "はい、準会員として参加でき、制作や運営の貢献実績に応じて本会員へ昇格することも可能です。",
  },
  {
    q: "@ryopc.org のメールアドレスはどうやって取得できますか？",
    a:
      "本会員になった後、理事会へ希望アカウント名を申請・承認されることで付与されます。",
  },
  {
    q: "会費はかかりますか？",
    a: "学生の本会員・準会員は原則無料で参加できます。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section id="faq" className="section border-y border-[rgba(255,255,255,0.08)]">
      <div className="wrap">
        <h2 className="h2 mb-4 measure">
          よくある質問<span className="text-accent"> / FAQ</span>
        </h2>
        <p className="lead mb-10 measure">
          入会や会員制度について、よくあるご質問をまとめました。
        </p>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
                <div
                  key={i}
                  className="border border-border bg-surface/50 rounded-md overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-surface-hover transition-colors focus:outline-none"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <span className="font-mono text-sm font-bold text-primary">
                        Q{i + 1}
                      </span>
                      <span className="text-secondary text-sm leading-relaxed uppercase-reset">
                        {faq.q}
                      </span>
                    </div>
                    <span
                      className={`flex items-center justify-center w-5 h-5 rounded-md border border-border text-xs font-mono transition-transform duration-200 ${
                        isOpen
                          ? "bg-accent text-[#09090B] border-transparent rotate-90"
                          : "text-muted"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 border-t border-border bg-base">
                      <p className="text-secondary text-sm leading-relaxed uppercase-reset">
                        <span className="font-semibold text-accent mr-2">
                          A.
                        </span>
                        {faq.a}
                      </p>
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
