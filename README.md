<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/0-draft/.github/main/images/marks/ransomware-via-vpn-dark.png"><img alt="" src="https://raw.githubusercontent.com/0-draft/.github/main/images/marks/ransomware-via-vpn-light.png" width="96"></picture>

# The door was the VPN

**English** | [日本語](README.ja.md)

In 2025, 61 of the 92 Japanese ransomware victims that could say how the attacker got in named their VPN appliance. Email accounted for two. This site explains why, using the floor plan of a fictional company, for executives and for engineers.

**Read it:** <https://0-draft.github.io/ransomware-via-vpn/> (日本語: <https://0-draft.github.io/ransomware-via-vpn/ja/>)

## Sources

- NPA statistics come from the National Police Agency's own workbooks (`*_jousei_data.xlsx`), cited by sheet name.
- The 32 vulnerabilities were checked against the CISA Known Exploited Vulnerabilities catalog (version 2026.12.23). KEV's "Unknown" ransomware flag is shown as unknown, never as "no".
- Incidents come only from the organization's own statements or official investigation reports. Where an organization said "network device" without naming a VPN, the site says "network device".
- Minato Precision Co., Ltd. (港精密株式会社) is fictional and labelled as a composite wherever it appears.
- Anything a primary source did not confirm is left out. The working notes, including what was excluded and why, are in [`research/`](research/).

The site contains no exploit code, payloads or attack steps.

## Corrections

If a number, date or attribution is wrong, open an issue with the source that shows it. Corrections are recorded in the revision history on the [Sources and method](https://0-draft.github.io/ransomware-via-vpn/sources/) page.

## Development

Requires Node.js 24+ and pnpm 12.

```bash
pnpm install
pnpm dev                 # http://localhost:4321/ransomware-via-vpn/
pnpm build
pnpm test
```

[docs/development.md](docs/development.md) covers the other commands, the code layout and CI.

## License

Text and figures: [CC BY 4.0](LICENSE-CONTENT). Code: [MIT](LICENSE). Data from the sources keeps its original terms.

This is an independent explainer. It is not affiliated with any vendor or with the National Police Agency, and it recommends no product.
