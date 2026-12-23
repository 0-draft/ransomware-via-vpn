// Revision history, newest first. The header, the footer, the table on
// /sources/ and each page's own history all read from here, so a refresh adds
// one entry and nothing else.
export interface Revision {
  rev: number;
  date: string;
  change: { en: string; ja: string };
  // Locale-free paths this revision changed ("/", "/cases/nagoya-port/").
  // Omit for a site-wide revision, which every page lists.
  pages?: string[];
}

export const REVISIONS: Revision[] = [
  {
    rev: 10,
    date: "2026-12-24",
    change: {
      en: "Door schedule checked against KEV catalog 2026.12.23. CVE-2026-131524, a pre-login flaw in the VPN web server of Cisco ASA and FTD that gives code execution as root, is added; the schedule now has 32 rows. No listed row changed.",
      ja: "建具表を KEV カタログ 2026.12.23 版と照合。ログイン前に届き root 権限でのコード実行に至る、Cisco ASA・FTD の VPN Web サーバの欠陥 CVE-2026-131524 を加え、32件とした。掲載済みの行に変更はない。",
    },
    pages: ["/the-doors/", "/engineering/pre-auth-surface/", "/sources/"],
  },
  {
    rev: 9,
    date: "2026-12-14",
    change: {
      en: "Four Japanese cases added from the organizations' own reports: Washington Hotel (external connection equipment, type not disclosed), Musashino University, Shibata Kouji Chousa and Osaki Electric (all three name the VPN). Ryomo Systems now cites its fourth report, which adds the theft of administrator credentials from the Active Directory server. Cases after the new entries are renumbered.",
      ja: "組織自身の発表に基づき国内の4事例を追加した。ワシントンホテル（外部接続機器、種類は非公表）、武蔵野大学、柴田工事調査、大崎電気工業（3件とも VPN と明記）。両毛システムズは第4報を出典とし、認証サーバ（AD）での管理者の認証情報の窃取を加えた。追加した事例より後の事例は番号を繰り下げた。",
    },
    pages: [
      "/cases/",
      "/cases/washington-hotel/",
      "/cases/musashino-university/",
      "/cases/ryomo-systems/",
      "/cases/shibata-kouji-chousa/",
      "/cases/osaki-electric/",
      "/sources/",
    ],
  },
  {
    rev: 8,
    date: "2026-12-11",
    change: {
      en: "Door schedule checked against KEV catalog 2026.12.10. The two other Ivanti bugs in the CVE-2026-104935 chain (CVE-2026-118527, CVE-2026-111357) are named in its row, with the 2026-10-29 fix. Three other new entries were not added: two report no access to the network, and one needs valid credentials.",
      ja: "建具表を KEV カタログ 2026.12.10 版と照合。CVE-2026-104935 の連鎖を成す Ivanti の残り2件（CVE-2026-118527、CVE-2026-111357）を同じ行に記し、2026年10月29日の修正を加えた。新たに載った他の3件は載せなかった（2件は社内への侵入が報告されておらず、1件は有効な認証情報を要する）。",
    },
    pages: ["/the-doors/", "/sources/"],
  },
  {
    rev: 7,
    date: "2026-12-11",
    change: {
      en: "Each chapter now carries a key plan: the same building drawn small, marking the part the chapter covers. The contents list became a drawing index (key plan, chapter, scale), and each chapter heading line shows its key plan. Chapter 1 adds Fig. 1-3, the same plan drawn twice: email through the main entrance and the reception's filter, and the VPN door into the corridor behind reception (later figures renumbered).",
      ja: "各章にキープラン（同じ建物を小さく描き、その章が扱う部分に印を付けた図）を付けた。目次をキープラン・章・縮尺を並べた図面目録にし、章の見出しの行にもキープランを置いた。第1章に図 1-3 を追加し、正面玄関から受付のフィルタを通るメールと、受付の奥の廊下に出る VPN の扉を同じ平面図で並べた（以降の図番号を繰り下げ）。",
    },
  },
  {
    rev: 6,
    date: "2026-11-08",
    change: {
      en: "Layout made easier to scan. Each page's summary cut to two or three sentences. In chapter 1, the four floor plans drawn per opening became one plan with a note for each opening. In chapter 2, the hospital report tables are laid out by step. In chapter 6, the measure tables became a two-column schedule with the evidence folded. The door schedule and the case index were cut to four columns. Each figure's sources fold into one line.",
      ja: "流し読みしやすい配置に変えた。各ページの要旨を2〜3文に短縮。第1章で開口部ごとに4枚あった平面図を1枚にまとめ、開口部ごとの注記を付けた。第2章の病院の報告書の表を手順ごとに区切った。第6章の対策の表を2列にし、根拠をたたんだ。建具表と事例の一覧を4列に削減。図の出典を1行にたたんだ。",
    },
  },
  {
    rev: 5,
    date: "2026-10-27",
    change: {
      en: "Text cut to the facts on every page (no announcements, figure-building notes or advice outside the what-to-do page); page titles name what each page answers; the report number and per-section scale tags removed.",
      ja: "全ページの本文を事実だけに削った（予告、図の作り方の説明、対策ページ以外での助言を削除）。ページの題名を各ページの内容を示すものに変更。報告書番号と節ごとの縮尺表示を削除。",
    },
  },
  {
    rev: 4,
    date: "2026-10-27",
    change: {
      en: "CVSS scores of the 2026-numbered rows checked against NVD; CVE-2026-15409 now shows 10.0 (CISA-ADP), and score sources corrected for four rows.",
      ja: "2026年番号の行の CVSS を NVD と照合。CVE-2026-15409 に 10.0（CISA-ADP）を記載し、4行の採点元を訂正。",
    },
    pages: ["/the-doors/"],
  },
  {
    rev: 3,
    date: "2026-10-26",
    change: {
      en: "Corrections after a full read against the sources: Kantsu reclassified to its own wording 'connection point with external networks' (9 VPN, 5 undisclosed, 1 other); case facts, hedges and attributions fixed across chapters 1 to 4 and 6; Ryomo now cites its own third report.",
      ja: "出典との全面照合による訂正。関通を自社の表現「外部ネットワークとの接続口」に変更（VPN 9件、種類非公表5件、その他1件）。第1〜4章と第6章で事例の事実、断定の度合い、帰属を修正。両毛システムズは自社の第3報を出典とした。",
    },
    pages: [
      "/",
      "/where-they-came-in/",
      "/after-the-door/",
      "/the-doors/",
      "/cases/",
      "/cases/handa-hospital/",
      "/cases/osaka-general-medical-center/",
      "/cases/nagoya-port/",
      "/cases/okayama-psychiatric/",
      "/cases/kantsu/",
      "/cases/askul/",
      "/cases/asahi/",
      "/cases/anabuki/",
      "/cases/ycc/",
      "/cases/seidensha/",
      "/cases/ryomo-systems/",
      "/cases/colonial-pipeline/",
      "/cases/boeing-distribution/",
      "/cases/cisa-csat/",
      "/cases/mitre/",
      "/what-to-do/",
      "/sources/",
    ],
  },
  {
    rev: 2,
    date: "2026-10-26",
    change: {
      en: "Home summary scoped to cases with a known entry route; Nagoya port reclassified as 'device type not disclosed' per the association's own wording; one source entry per document; source titles and dates checked against the documents.",
      ja: "冒頭の要約を「侵入経路が判明した事案」に限定。名古屋港を協会自身の表現に合わせて「機器の種類は非公表」に変更。出典を1文書1件に統合し、題名と日付を原文と照合。",
    },
    pages: ["/", "/cases/", "/cases/nagoya-port/", "/sources/"],
  },
  { rev: 1, date: "2026-10-25", change: { en: "First publication", ja: "初版" } },
];

export const LATEST: Revision = REVISIONS[0] as Revision;

/** Revisions that changed this page (site-wide ones included), newest first. */
export function revisionsFor(path: string, all: Revision[] = REVISIONS): Revision[] {
  const p = path.endsWith("/") ? path : `${path}/`;
  return all.filter((r) => !r.pages || r.pages.includes(p));
}
