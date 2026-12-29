<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/0-draft/.github/main/images/marks/ransomware-via-vpn-dark.png"><img alt="" src="https://raw.githubusercontent.com/0-draft/.github/main/images/marks/ransomware-via-vpn-light.png" width="96"></picture>

# 扉はVPNだった

[English](README.md) | **日本語**

2025年、侵入経路が判明した国内のランサムウェア被害92件のうち61件は VPN 機器からの侵入だった。不審メールは2件にとどまる。このサイトは、架空の会社の平面図を使って、その理由を経営層と技術者の両方に向けて説明する。

**読む:** <https://0-draft.github.io/ransomware-via-vpn/ja/>（English: <https://0-draft.github.io/ransomware-via-vpn/>）

## 出典

- 警察庁の統計は、警察庁が公開している統計データ（`*_jousei_data.xlsx`）からシート名付きで引いている。
- 32件の脆弱性は、CISA の Known Exploited Vulnerabilities カタログ（2026.12.23 版）と照合した。KEV でランサムウェア利用が「Unknown」のものは「不明」と表示し、「なし」とは書かない。
- 事例は、組織自身の発表か公式の調査報告書だけを根拠にしている。組織が「ネットワーク機器」とだけ述べている場合は、VPN と書かずに「ネットワーク機器」と書く。
- 港精密株式会社（Minato Precision Co., Ltd.）は架空の会社で、登場する図には必ず複合事例と明記している。
- 一次情報で確認できなかったことは載せていない。除外した項目とその理由を含む調査メモは [`research/`](research/) にある。

攻撃コード、ペイロード、攻撃手順は載せていない。

## 訂正

数字、日付、出典の帰属に誤りがあれば、それを示す資料を添えて issue を立ててほしい。訂正は[出典と方法](https://0-draft.github.io/ransomware-via-vpn/ja/sources/)ページの改訂履歴に記録する。

## 開発

Node.js 24 以上と pnpm 12 が必要。

```bash
pnpm install
pnpm dev                 # http://localhost:4321/ransomware-via-vpn/
pnpm build
pnpm test
```

ほかのコマンド、コードの構成、CI は [docs/development.ja.md](docs/development.ja.md) にある。

## ライセンス

本文と図: [CC BY 4.0](LICENSE-CONTENT)。コード: [MIT](LICENSE)。出典のデータは元の利用条件に従う。

独立した解説サイトであり、いかなるベンダーとも警察庁とも関係はない。特定の製品を推奨しない。
