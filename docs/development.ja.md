# 開発

[English](development.md) | **日本語**

Node.js 24 以上と pnpm 12 が必要。

```bash
pnpm install
pnpm dev                 # http://localhost:4321/ransomware-via-vpn/
pnpm build               # dist/ に静的サイト、dist/og/ に OG 画像、続けて dist/pagefind/ に検索索引を出力
pnpm preview             # GitHub Pages と同じく /ransomware-via-vpn/ 配下で dist/ を配信
pnpm lint                # Biome
pnpm check               # astro check
pnpm test                # Vitest（データ、図形、操作ロジック）
pnpm test:e2e            # Playwright + axe（デスクトップとモバイル。先に pnpm build）
pnpm validate:data       # 出典、参照、英日テキストの検査
pnpm perf                # Lighthouse（モバイル、3回の中央値）で予算を検査（先に pnpm build）
```

## 構成

| パス | 内容 |
| --- | --- |
| `src/content/chapters/{en,ja}/` | 本文（MDX）。英語版と日本語版は同じスラッグ、節、図を持つ。 |
| `src/data/` | 統計、脆弱性、事例、用語集、各図が参照する出典一覧 `sources/*.json`。 |
| `src/lib/plan.ts` | 平面図の座標。デスクトップ用とスマートフォン用の2レイアウト。侵入経路が扉以外で壁を通らないことを単体テストで確かめている。 |
| `src/components/` | 平面図、スクロール図、建具表、サンドボックス、図と出典の部品。 |
| `research/` | 出典調査とデザインの決定記録。 |

## CI とデプロイ

`.github/workflows/ci.yml` は Biome、markdownlint、`astro check`、カバレッジ付きの Vitest、データ検査、`pnpm audit`、プルリクエストでの依存関係レビュー、ビルド、明暗両テーマ・デスクトップとモバイルでの Playwright + axe、`#フラグメント` まで確かめるオフラインのリンク検査、5ページの Lighthouse（performance 0.9 以上、accessibility 1、CLS 0.05 以下、ページごとの転送量の上限）、ワークフローの actionlint + zizmor を実行する。日本語フォントはビルド時にサイトで使っている文字だけに絞り、言語と太さごとに1ファイルにしている。絞った結果に無い字形をページが必要とした場合はビルドが失敗する。CodeQL は push のたびと毎週実行する。Dependabot は毎週月曜に npm と Actions の更新を提案する（7日間のクールダウン付き）。`kev-drift.yml` は毎週月曜に建具表と KEV の最新版を照合し、掲載済みの行が変わったときや調べるべき新しいリモートアクセス製品の登録があったときに issue を1件立てて更新する。行を自動で追加することはしない。Actions はすべてコミット SHA で固定している。pnpm は公開から2日未満のパッケージを受け付けない（`pnpm-workspace.yaml` の `minimumReleaseAge`）。Lighthouse のジョブは版を固定した Chrome for Testing で動かす。

`main` への push は、すべての検査に通ったときだけ GitHub Pages に公開される。
