# 設計プラン: JSEF サイトデザイン

## 目的
jsef（日本学生エンジニア連盟 / Japan Student Engineers Federation）の公式サイトのデザインを整理・軽微に洗練する。実装は行わず、設計プランのみを出力する。実装は別の実装担当エージェントに委ねる。

## 前提・現状（読み取り済み）
- Next.js 16 / React 19 / Tailwind CSS 4、App Router、日本語サイト（`lang="ja"`）
- `app/globals.css` に独自デザインシステム（トークン・タイポグラフ・ボタン・ターミナルモチーフ・テーブル）が既に定義済み
- `app/page.tsx` で 6 セクション（Hero / About / Activities / Membership / Governance / FAQ）＋ Navbar / Footer をレンダリング
- `components/ui/button.tsx` + `cn.ts` が存在。lucide-react（MIT）使用
- ダーク地（#09090B）／アクセント emerald（#10B981）／Noto Sans JP 優先のシステムフォントスタック

## 設計方針（design-taste-frontend 準拠）
- 開頭3秒で「学生主体の技術連盟」というオファーを明確に。Hero の見出しが主導。
- 文はセンテンスケース、大文字・装飾ルール・矢印・バッジ・光彩は使わない。
- アイコンは一色（lucide, stroke currentColor）。画像はオリジナルまたはライセンスフリーのみ。
- クレジットは最小限：フッターの支援クレジット行を1行に抑え、フォント・アイコンは OFL/MIT の無料アセットのみでライセンス費用をゼロにする（“クレジットをできるだけ安く”＝コスト最小化）。
- レスポンシブ（1240pxラップ、モバイル優先のパディング）、キーボード・フォーカス・スキップリンク対応は現状維持。

## デザイントークン（globals.css 既定、変更なし）
- 地面: bg-base #09090B、surface #111114、surface-hover #18181B
- ヘアライン: border rgba(255,255,255,0.08)、border-accent rgba(16,185,129,0.25)
- 文字: primary #FAFAFA、secondary #A1A1AA、muted #71717A、accent #10B981
- フォント: sans（Noto Sans JP 等システムスタック）、mono（JetBrains Mono 等）
- タイポグラフ: h1/h2/h3/lead/body/label/nav-text/btn-text、section パディング（144/112/88px）

## 画面構成・セクション一覧（変更なし、順序固定）
1. Hero — キャッチ、主CTA（メンバー応募／GitHub）、副CTA（GSEF 本部）、ターミナルモチーフ
2. About — ミッション、GSEF との関係、ryopc.org 支援記述
3. Activities — 活動4項目（OSS 開発、ハッカソン、非エンジニア共創、グローバル連携）
4. Membership — 会員種別3種（本会員／準会員／賛助会員）比較テーブル
5. Governance — ガバナンスルール5項目
6. FAQ — アコーディオン4項目
- グローバル: Navbar（スキップリンク、メニュー、ロゴ）、Footer（リンク／問い合わせ／著作権）

## クレジット・ライセンス戦略（コスト最小化）
- フォント：システムフォント優先、OFL フォントのみ追加（有償フォント不使用）
- アイコン：lucide-react（MIT）一色アイコンのみ
- 画像：既存の logo.jpg／icon.jpg をそのまま使用。新規画像は追加しない。
- フッタークレジット：1行、小文字、控えめ。リンクは ryopc.org 1件のみ。
- 有償アセット・有償フォント・外部フォントサービスは導入しない。

## 軽微な洗練タスク（実装担当向け、順序推奨）
1. Hero の見出しを1文にまとめ、オファーを3秒で伝える（現状2行＋強調）。`<br>` の扱いをモバイルで確認。
2. ターミナルモチーフの出力テキストを最新のガバナンス状態と整合させる（巡回委員・リコール等）。
3. Activities の項目間に視覚的距離をつけ、2番目以降で距離を変化（design-taste-frontend の「Change distance on project two」）。
4. Membership テーブルをモバイルで横スクロールまたはカード化し、可読性を担保。
5. FAQ アコーディオンのフォーカス管理とアニメーションを減減動対応に整合。
6. フッタークレジットを1行・小文字に集約し、支援リンクを ryopc.org のみに絞る。
7. globals.css のトークンを変数として一元管理し、ハードコード色（#09090B 等）を変数置換。

## 非対象（スコープ外）
- 新規ページの追加、ブランドロゴの刷新、アニメーション導入、ダーク/ライトモード切替、多言語化（英語併記は既存のまま維持）
- 実装コードの変更（本プランは設計のみ）

## 検証
- `npm run lint`（eslint）でエラーゼロ
- `npm run build`（next build）でビルドエラーゼロ
- モバイル幅でHero見出し・ターミナル・Membershipテーブルの崩れを目視確認

## 未解決の判断
なし。実装担当が本プランに基づきコード変更を行うこと。
