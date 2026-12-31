"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Star, Rocket, Clock, GitBranch } from "lucide-react";

const reviews = [
  {
    title: "OSS 開発プロジェクト",
    body:
      "学生主体のオープンソース開発を推進し、複数のリポジトリでコードレビューとリリースを行いました。",
  },
  {
    title: "ハッカソン開催",
    body:
      "オンライン・オフラインを問わないハッカソンを通じ、世代を超えたチーム開発を実現しました。",
  },
  {
    title: "グローバル連携",
    body:
      "GSEF 本部を通じた海外の学生開発者との交流・国際プロジェクトに参画しました。",
  },
];

const goals = [
  {
    label: "会員拡大",
    body:
      "日本国内の学生エンジニア・クリエイターの参加をさらに広げます。",
  },
  {
    label: "国際プロジェクト",
    body:
      "GSEF と連携し、世界基準の OSS 開発への橋渡しを強化します。",
  },
  {
    label: "技術交流",
    body:
      "LT 会・コードレビュー会を定期開催し、知見を共有します。",
  },
];

export default function NewYear() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date("2027-01-01T00:00:00+09:00");

    const tick = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="new-year" className="section border-y border-[rgba(255,255,255,0.08)]">
      <div className="wrap">
        <div className="grid-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono text-[20px] font-bold text-accent">&gt;_</span>
              <span className="text-xs font-medium text-accent/80 uppercase-reset tracking-wider">
                jsef — new year 2027
              </span>
            </div>

            <h1 className="h1 mb-6 measure">
              謹賀新年<span className="text-accent"> 2027</span>
            </h1>

            <p className="lead mb-10">
              日本学生エンジニア連盟（JSEF）は、世界学生エンジニア連盟（GSEF）の日本地域連盟として、2027年も学生エンジニアが世界とつながる場所をつくり続けます。
            </p>

            <div className="space-y-8">
              <h2 className="h2 mb-4 measure">2026 年の活動振り返り</h2>
              <div className="space-y-6">
                {reviews.map((review, i) => (
                  <div key={review.title} className="grid-12 items-baseline">
                    <div className="lg:col-span-3 text-right lg:text-left">
                      <span className="font-mono text-xs text-[#71717A] uppercase-reset tracking-wider">
                        {i + 1}
                      </span>
                    </div>
                    <div className="lg:col-span-9 lg:col-start-4">
                      <h3 className="h3 mb-1">{review.title}</h3>
                      <p className="body text-sm">{review.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 space-y-8">
              <h2 className="h2 mb-4 measure">2027 年の目標</h2>
              <div className="grid-12 gap-6">
                {goals.map((goal) => (
                  <div
                    key={goal.label}
                    className="lg:col-span-4 p-6 border border-[rgba(255,255,255,0.06)] rounded-lg bg-surface"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-4 h-4 text-accent" />
                      <span className="text-xs font-medium text-accent/80 uppercase-reset tracking-wider">
                        {goal.label}
                      </span>
                    </div>
                    <p className="body text-sm">{goal.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="space-y-6">
              <div className="p-8 border border-[rgba(255,255,255,0.08)] rounded-lg bg-surface">
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-muted">正月までのカウントダウン（JST）</span>
                </div>
                <div className="flex items-baseline gap-2 mb-2 font-mono text-2xl font-bold text-primary">
                  <span>{String(timeLeft.days).padStart(2, "0")}</span>
                  <span className="text-muted">日</span>
                  <span>{String(timeLeft.hours).padStart(2, "0")}</span>
                  <span className="text-muted">時</span>
                  <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
                  <span className="text-muted">分</span>
                  <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
                  <span className="text-muted">秒</span>
                </div>
                <p className="text-xs text-muted/80 mt-2">
                  日本標準時 2027 年 1 月 1 日 0 時 0 分 0 秒 まで
                </p>
              </div>

              <div className="p-8 border border-[rgba(255,255,255,0.08)] rounded-lg bg-surface">
                <div className="flex items-center gap-2 mb-6">
                  <Rocket className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-muted">新年特別 CTA</span>
                </div>
                <Link href="#membership" className="btn btn--primary flex items-center justify-center gap-2 w-full mb-3">
                  <span className="icon icon--accent"><GitBranch /></span>
                  メンバーに応募する（GitHub）
                </Link>
                <Link href="https://gsef.ryopc.org" target="_blank" rel="noopener noreferrer" className="btn btn--secondary flex items-center justify-center gap-2 w-full">
                  <span className="icon"><GitBranch /></span>
                  GSEF グローバル本部を見る
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
