import type { LocalizedText } from '../types/portfolio';

export interface SherryKpi {
  label: LocalizedText;
  value: string;
  detail: LocalizedText;
}

export interface SherryPillar {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  points: LocalizedText[];
}

export interface SherryCapabilityDomain {
  code: string;
  title: LocalizedText;
  desc: LocalizedText;
  highlights: LocalizedText[];
}

export interface SecurityToolSummary {
  id: 'nessus' | 'trivy' | 'bandit';
  layer: LocalizedText;
  tool: string;
  version: string;
  badge: LocalizedText;
  headline: LocalizedText;
  scope: LocalizedText;
}

export interface AuditComparisonRow {
  category: LocalizedText;
  before: LocalizedText;
  after: LocalizedText;
  remediation: LocalizedText;
}

export interface SecurityHighlight {
  rule: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export const SHERRY_META = {
  name: {
    zh: 'Sherry（橘雪莉）— 自主多模態 AI 伴侶與擴充平台',
    en: 'Sherry — Autonomous Multimodal AI Companion & Extensible Platform',
  },
  publicRelease: 'v1.10.0',
  latestVersion: 'v1.11.0',
  period: '2026 – Present',
  repoUrl: 'https://github.com/YuuuuutoOuO/Sherry-An-AI-Companion-Platform',
  role: {
    zh: '獨立系統規劃、全端開發、資安防護設計與 DevSecOps 維運',
    en: 'Solo System Architect, Full-Stack Developer, Security Design & DevSecOps',
  },
  summary: {
    zh: '從零獨立打造的跨平台多模態 AI 伴侶與代理人系統，結合長期記憶、動態情緒與自主互動體驗、12 大可插拔擴充模組與專屬 Web 管理控制台，並於 v1.11.0 完成抗量子安全就緒（Post-Quantum Ready）防護升級與三層資安健檢驗證。',
    en: 'An independently engineered, cross-platform multimodal AI companion and agent platform uniting long-term memory, dynamic affect and autonomous interaction, 12 hot-pluggable expansion modules, and a dedicated Web Console—hardened in v1.11.0 with Post-Quantum Ready security and 3-layer security audit verification.',
  },
  versionNotice: {
    zh: '版本與保密說明：目前公開展示版本為 v1.10.0，內部最新版本已推進至 v1.11.0（涵蓋 12 大擴充模組、專屬 Web 管理控制台與前瞻資安強化）。考量核心機制與專利申請規劃，本專區僅展示產品能力、系統規模與資安驗證成果，不公開底層技術架構與實作細節。',
    en: 'Release & Confidentiality Note: The public showcase is at v1.10.0 while internal development has reached v1.11.0 (12 pluggable modules, unified Web Console, and forward-looking security hardening). In consideration of intellectual property and patent planning, this showcase highlights product capabilities, scale, and verified security outcomes without disclosing underlying technical implementations.',
  },
  ipNotice: {
    title: {
      zh: '技術細節保護與交流說明',
      en: 'Intellectual Property & Collaboration Note',
    },
    detail: {
      zh: '為保護核心研發成果並配合專利申請規劃，本網站不揭露 Sherry 的底層演算法、模型調度機制、內部資料架構與原始實作細節。如對系統設計理念、AI 資安治理或研發合作有興趣，歡迎透過下方聯絡方式交流。',
      en: 'To protect proprietary R&D and support ongoing patent planning, underlying algorithms, scheduling mechanisms, internal data architectures, and implementation details are intentionally omitted. Feel free to reach out for academic or R&D discussions on AI systems and security governance.',
    },
  },
  capabilityTags: [
    'AI Agent Platform',
    'Multimodal Companion',
    '12 Pluggable Mods',
    'Web Console & Live2D',
    'Autonomous Guardrails',
    'Self-Healing Continuity',
    'Post-Quantum Ready',
    'DAST / SCA / SAST',
    'CI/CD Quality Gates',
  ],
};

export const SHERRY_KPIS: SherryKpi[] = [
  {
    label: { zh: '最新研發版本', en: 'Latest Milestone' },
    value: 'v1.11.0',
    detail: { zh: '持續迭代演進 · 完整版本治理', en: 'Active iteration · Full lifecycle governance' },
  },
  {
    label: { zh: '系統與模組規模', en: 'Platform Scale' },
    value: '17 + 12',
    detail: { zh: '17 項核心服務 · 12 大熱插拔擴充模組', en: '17 core services · 12 hot-pluggable modules' },
  },
  {
    label: { zh: 'Web 控制台能力', en: 'Web Console Scope' },
    value: '240+ APIs',
    detail: { zh: '跨平台管理、即時遙測、審計與互動面板', en: 'Cross-platform ops, telemetry, audit & UI' },
  },
  {
    label: { zh: '三層資安驗證', en: 'Security Audits' },
    value: '0 Crit / High',
    detail: { zh: 'DAST + SCA (109→0 CVE) + SAST 清零', en: 'DAST + SCA (109→0 CVE) + SAST cleared' },
  },
];

export const SHERRY_OVERVIEW_OUTCOMES: LocalizedText[] = [
  {
    zh: '打造具長期記憶、動態情緒與日常作息感的自主 AI 陪伴體驗，能自然融入即時通訊群組與個人對話節奏，同時具備完善的安全護欄與互動邊界。',
    en: 'Delivers an autonomous AI companion experience with long-term memory, dynamic affect, and daily presence that blends naturally into group and private conversations under strict safety guardrails.',
  },
  {
    zh: '整合文字對話、即時語音通話、音樂播放、視覺理解與數位創作等多模態能力，並擴展至 12 大可插拔擴充模組，涵蓋深度研究、情報哨兵、直播劇院、互動遊戲與市場追蹤等多元場景。',
    en: 'Unifies text chat, real-time voice interaction, music playback, visual understanding, and creative tools alongside 12 hot-pluggable modules spanning deep research, feed monitoring, livestream theater, interactive games, and market tracking.',
  },
  {
    zh: '提供跨平台專屬 Web 管理控制台與超過 240 項管理與互動端點，整合即時狀態監控、權限控管、操作稽核與角色互動展示。',
    en: 'Provides a dedicated cross-platform Web Console backed by 240+ operational and interactive endpoints for live monitoring, access control, audit logging, and character interaction.',
  },
  {
    zh: 'v1.11.0 完成高可用自癒復原、現代化傳輸安全與抗量子安全就緒（Post-Quantum Ready）防護升級，並通過 Nessus、Trivy 與 Bandit 三層資安健檢，關鍵風險全數清零。',
    en: 'v1.11.0 upgrades continuity self-healing, modern transport protection, and Post-Quantum Ready defense, passing 3-layer security audits (Nessus, Trivy, Bandit) with zero critical or high risks.',
  },
];

export const SHERRY_CORE_CAPABILITIES: SherryPillar[] = [
  {
    id: 'autonomous-companion',
    tag: { zh: 'v1.11.0 體驗升級', en: 'Enhanced in v1.11.0' },
    title: { zh: '情境感知與自主互動陪伴', en: 'Context-Aware Autonomous Companion' },
    summary: {
      zh: '兼具即時回應與自主參與能力，結合長期記憶、關係演進與動態情緒回饋，讓跨日互動保持連貫與溫度。',
      en: 'Combines responsive conversation with autonomous participation, uniting long-term memory, evolving relationships, and dynamic affect for coherent multi-day companionship.',
    },
    points: [
      {
        zh: '支援個人與群組情境隔離、多角色互動沙盒與角色日常狀態呈現，避免跨場景資訊混雜。',
        en: 'Supports private/group context isolation, multi-persona interactive sandboxes, and lifelike daily presence without cross-context leakage.',
      },
      {
        zh: '內建風險分級、互動頻率預算控管與一鍵緊急停止（Kill Switch），確保長時運行穩定可控。',
        en: 'Built-in risk tiers, activity budgeting, and an instant Kill Switch ensure safe, predictable long-running operation.',
      },
    ],
  },
  {
    id: 'multimodal-ecosystem',
    tag: { zh: '12 大擴充模組', en: '12 Pluggable Mods' },
    title: { zh: '多模態互動與熱插拔擴充生態', en: 'Multimodal Capabilities & Plugin Ecosystem' },
    summary: {
      zh: '跨足文字、語音、音樂、影像與個人助理等多元介面，並透過模組化擴充機制支援執行期動態啟停。',
      en: 'Spans text, voice, music, visual media, and personal assistant workflows with modular expansion supporting runtime enable/disable.',
    },
    points: [
      {
        zh: '涵蓋條件式情報推播、個人待辦秘書、自主深度研究、社群資訊巡檢與數位畫布創作。',
        en: 'Includes conditional briefings, personal task secretary, autonomous deep research, community feed sentinel, and digital canvas creation.',
      },
      {
        zh: '內建多款互動小遊戲、TRPG 戰役引擎、同步直播影院與金融市場模擬追蹤，滿足多樣化社群需求。',
        en: 'Features interactive mini-games, a TRPG campaign engine, synchronized livestream theater, and simulated market tracking for diverse community scenarios.',
      },
    ],
  },
  {
    id: 'reliability-security',
    tag: { zh: 'v1.11.0 資安加固', en: 'Hardened in v1.11.0' },
    title: { zh: '高可用維運與前瞻資安防護', en: 'High Availability & Forward-Looking Security' },
    summary: {
      zh: '以服務連續性與縱深防禦為核心，結合異常自癒復原、跨平台管理控制台與抗量子安全就緒設計。',
      en: 'Built around operational continuity and defense-in-depth, combining self-healing recovery, a unified management console, and Post-Quantum Ready protection.',
    },
    points: [
      {
        zh: '具備服務異常隔離與任務斷點續接能力，兼顧即時互動流暢度與長時間無人值守穩定性。',
        en: 'Features fault isolation and seamless task resumption to maintain responsive interaction and unattended uptime.',
      },
      {
        zh: '落實嚴格存取驗證、操作審計追蹤、自動化 CI 品質把關與三層資安掃描，實質風險全數歸零。',
        en: 'Enforces strict access verification, audit trails, automated CI quality gates, and 3-layer security scanning with zero critical/high vulnerabilities.',
      },
    ],
  },
];

export const SHERRY_CAPABILITY_DOMAINS: SherryCapabilityDomain[] = [
  {
    code: '01 · COMPANION',
    title: { zh: '自主陪伴與多角色互動體驗', en: 'Autonomous Companion & Social Experience' },
    desc: {
      zh: '整合即時對話、長期記憶管理、動態情緒狀態與角色日常感，並支援多角色互動劇場與安全護欄治理。',
      en: 'Unites real-time conversation, long-term memory, dynamic emotional presence, and multi-persona interactive scenes under strict safety guardrails.',
    },
    highlights: [
      { zh: '個人／群組隱私邊界嚴格隔離', en: 'Strict private & group context isolation' },
      { zh: '可控自主互動、風險分級與一鍵緊急停止', en: 'Controlled autonomy, risk tiers & Kill Switch' },
    ],
  },
  {
    code: '02 · MULTIMODAL',
    title: { zh: '即時語音、音樂與個人效率助理', en: 'Voice, Media & Personal Productivity' },
    desc: {
      zh: '提供自然流暢的語音通話互動、群組音樂點播播放、條件式即時情報推播與日常待辦管理。',
      en: 'Delivers fluid voice interaction, group music playback, conditional event briefings, and everyday personal task management.',
    },
    highlights: [
      { zh: '低延遲即時語音互動與自然插話中斷體驗', en: 'Low-latency voice interaction with natural barge-in' },
      { zh: '條件觸發情報簡報與跨重啟任務續接', en: 'Conditional briefings & cross-restart continuity' },
    ],
  },
  {
    code: '03 · ECOSYSTEM',
    title: { zh: '12 大可插拔擴充模組生態', en: '12 Hot-Pluggable Expansion Modules' },
    desc: {
      zh: '每個功能模組獨立封裝並可依需求動態啟停，從生產力研究到社群娛樂皆可彈性組合。',
      en: 'Independently packaged modules that can be toggled on demand, spanning productivity research to community entertainment.',
    },
    highlights: [
      { zh: '深度網路研究、社群情報哨兵、市場與量化模擬追蹤', en: 'Deep research, feed sentinel & simulated market tracking' },
      { zh: '數位畫布、直播影院、7 款互動小遊戲、TRPG 與多角色劇場', en: 'Digital canvas, livestream theater, 7 mini-games, TRPG & roleplay' },
    ],
  },
  {
    code: '04 · GOVERNANCE',
    title: { zh: '專屬 Web 控制台與 DevSecOps 治理', en: 'Web Console & DevSecOps Governance' },
    desc: {
      zh: '集中式跨平台管理介面搭配即時健康遙測、操作審計、自動化品質管線與抗量子安全就緒防護。',
      en: 'Centralized cross-platform console paired with live health telemetry, audit trails, automated CI gates, and Post-Quantum Ready defense.',
    },
    highlights: [
      { zh: '240+ 管理與互動端點、角色互動介面與完整審計軌跡', en: '240+ console endpoints, interactive UI & full audit trails' },
      { zh: '強制現代傳輸加密、抗量子安全就緒與自動化回歸驗證', en: 'Modern transport encryption, Post-Quantum Ready & CI verification' },
    ],
  },
];

export const SHERRY_SECURITY_TOOLS: SecurityToolSummary[] = [
  {
    id: 'nessus',
    layer: { zh: 'DAST · 動態 Web 弱點掃描', en: 'DAST · Dynamic Web App Scan' },
    tool: 'Tenable Nessus',
    version: '2026/11',
    badge: { zh: '0 Crit / 0 High / 0 App 弱點', en: '0 Crit / 0 High / 0 App Vulns' },
    headline: {
      zh: 'Web 管理控制台未檢出 XSS、SQLi、SSRF、認證繞過或敏感檔案外洩。',
      en: 'No XSS, SQLi, SSRF, authentication bypass, or sensitive file exposure found on the Web Console.',
    },
    scope: { zh: '對象：Web 管理控制台公開與管理端點（DAST 實測驗證）', en: 'Target: Web Console public & admin endpoints (DAST verified)' },
  },
  {
    id: 'trivy',
    layer: { zh: 'SCA + Secrets · 供應鏈與機敏掃描', en: 'SCA + Secrets · Dependency & Leak Scan' },
    tool: 'Trivy',
    version: 'v0.76.2',
    badge: { zh: '109 CVE → 0 · 0 Secrets', en: '109 CVE → 0 · 0 Secrets' },
    headline: {
      zh: '全數修復 16 項直接與傳遞相依套件已知漏洞並完成雜湊鎖定；版控全歷史 0 機敏外洩。',
      en: 'Resolved all 16 vulnerable direct & transitive dependencies with hash-locked integrity; 0 secrets in full version history.',
    },
    scope: { zh: '對象：v1.11.0 依賴清單與全倉機敏檢核（2026/11/27）', en: 'Target: v1.11.0 dependencies & full repo secrets audit (Nov 27, 2026)' },
  },
  {
    id: 'bandit',
    layer: { zh: 'SAST · 靜態程式碼安全分析', en: 'SAST · Static Application Security Testing' },
    tool: 'Bandit',
    version: 'v1.9.4',
    badge: { zh: 'High 3 → 0 · 實質風險清零', en: 'High 3 → 0 · Real Risks Cleared' },
    headline: {
      zh: '高風險與實質中風險告警全數歸零，並透過結構性重構大幅收斂靜態掃描告警，剩餘項目皆完成人工審計。',
      en: 'All high-severity and actionable medium findings cleared; structural refactoring cut remaining alerts to audited safe patterns.',
    },
    scope: { zh: '對象：v1.11.0 全專案原始碼 + 119 支安全回歸測試全數通過', en: 'Target: v1.11.0 full codebase + 119 security regression tests passed' },
  },
];

export const SHERRY_AUDIT_COMPARISON: AuditComparisonRow[] = [
  {
    category: { zh: 'Trivy — 依賴套件漏洞（SCA）', en: 'Trivy — Dependency CVEs (SCA)' },
    before: { zh: '109 項（8 Crit / 58 High / 39 Med / 4 Low）', en: '109 (8 Crit / 58 High / 39 Med / 4 Low)' },
    after: { zh: '0 項（清零）', en: '0 (Cleared)' },
    remediation: {
      zh: '全面升級 16 項受影響之直接與傳遞套件、建立相依版本安全下限，並同步雜湊鎖定檔與相容性驗證。',
      en: 'Upgraded 16 affected direct & transitive dependencies, enforced version security floors, and verified hash-locked integrity.',
    },
  },
  {
    category: { zh: 'Trivy — 機敏資訊（Secrets）', en: 'Trivy — Secrets Detection' },
    before: { zh: '3 項本機執行期檔案', en: '3 local runtime files' },
    after: { zh: '0 項（版控全歷史 0 外洩）', en: '0 (0 leaks in full VCS history)' },
    remediation: {
      zh: '確認皆未進入版本控制，建立執行期目錄排除規則與自動化一鍵資安巡檢流程。',
      en: 'Verified untracked in version control; established runtime exclusion policies and automated security audit workflows.',
    },
  },
  {
    category: { zh: 'Bandit — 高風險告警（High）', en: 'Bandit — High Severity Findings' },
    before: { zh: '3 項', en: '3 findings' },
    after: { zh: '0 項（清零）', en: '0 (Cleared)' },
    remediation: {
      zh: '針對非密碼學用途之雜湊計算補齊安全合規標註，符合 FIPS 與靜態掃描最佳實踐。',
      en: 'Standardized non-cryptographic hashing annotations to meet FIPS and static analysis compliance.',
    },
  },
  {
    category: { zh: 'Bandit — 實質中風險（XXE / 外部連線 / 供應鏈）', en: 'Bandit — Actionable Mediums' },
    before: { zh: '7 項', en: '7 findings' },
    after: { zh: '0 項（清零）', en: '0 (Cleared)' },
    remediation: {
      zh: '補齊多層 XML 安全解析防護、外部連線協議白名單驗證與外部模型資源版本鎖定機制。',
      en: 'Added layered XML safety defenses, outbound URL scheme allowlisting, and pinned external model revisions.',
    },
  },
  {
    category: { zh: 'Bandit — 網路介面綁定風險', en: 'Bandit — Network Binding Exposure' },
    before: { zh: '19 項', en: '19 findings' },
    after: { zh: '3 項（已審計安全設計）', en: '3 (Audited safe design)' },
    remediation: {
      zh: '全面收斂預設監聽範圍至本機迴路、導入 Fail-Fast 安全綁定防護與標準化位址邊界檢查。',
      en: 'Defaulted listeners to loopback interfaces with fail-fast binding guards and standardized address boundary checks.',
    },
  },
  {
    category: { zh: 'Bandit — 動態查詢結構風險', en: 'Bandit — Dynamic Query Patterns' },
    before: { zh: '40 項', en: '40 findings' },
    after: { zh: '29 項（全參數化已審計）', en: '29 (Parameterized & audited)' },
    remediation: {
      zh: '統一抽象識別符白名單驗證並將多處查詢重構為純靜態參數化語句，拒絕以散落忽略註解掩蓋風險。',
      en: 'Unified identifier allowlist validation and refactored queries into static parameterized statements without blanket suppressions.',
    },
  },
];

export const SHERRY_SECURITY_HIGHLIGHTS: SecurityHighlight[] = [
  {
    rule: 'Post-Quantum Ready',
    title: { zh: '現代化傳輸安全與抗量子就緒架構', en: 'Modern Transport & Post-Quantum Readiness' },
    detail: {
      zh: 'v1.11.0 全面強化傳輸層安全與憑證管理，並針對長期資料機密性與稽核真實性導入抗量子安全就緒之縱深防禦設計。',
      en: 'v1.11.0 strengthens transport security and certificate lifecycle while introducing Post-Quantum Ready defense-in-depth for long-term confidentiality and integrity.',
    },
  },
  {
    rule: 'Defense-in-Depth',
    title: { zh: '預設拒絕、多層輸入與供應鏈防護', en: 'Default-Deny, Input & Supply-Chain Defense' },
    detail: {
      zh: '涵蓋預設拒絕存取控管、CSRF 與暴力破解防護、XXE / SSRF / 注入防禦、相依安全下限鎖定與完整管理操作審計。',
      en: 'Combines default-deny access control, CSRF & brute-force protection, XXE/SSRF/injection defenses, locked dependency floors, and full admin audit logging.',
    },
  },
  {
    rule: 'Verification',
    title: { zh: '自動化回歸測試與四軌 CI 品質把關', en: 'Automated Regression & Multi-Track CI Gates' },
    detail: {
      zh: '累積 119 支安全回歸測試全數通過（Diff Coverage 85%–88%），並結合自動化測試、架構邊界檢查、機敏掃描與靜態型別檢核。',
      en: '119 security regression tests passed (85%–88% diff coverage), backed by automated CI pipelines for testing, boundary checks, secret scanning, and static typing.',
    },
  },
];

export const SHERRY_NESSUS_EVIDENCE = {
  title: {
    zh: 'Tenable Nessus Web 應用弱點掃描摘要（2026/11）',
    en: 'Tenable Nessus Web Application Scan Summary (Nov 2026)',
  },
  imageSrc: './images/sherry-nessus-summary.png',
  imageAlt: {
    zh: 'Sherry Web 管理控制台經 Tenable Nessus 掃描之弱點摘要截圖',
    en: 'Tenable Nessus vulnerability scan summary for Sherry Web Console',
  },
  summary: {
    zh: '掃描結論：0 Critical、0 High、0 應用程式層 Web 弱點（未檢出 XSS、SQLi、SSRF、認證繞過或敏感檔案外洩等風險）。',
    en: 'Verdict: 0 Critical, 0 High, and 0 application-layer web vulnerabilities (no XSS, SQLi, SSRF, auth bypass, or sensitive exposure detected).',
  },
  analysisPoints: [
    {
      zh: '3 項 Medium（Plugin 45411 / 51192 / 57582）：皆因掃描環境為本地測試虛擬網域且使用自簽憑證所致；正式環境套用受信任 CA 憑證即可完全消除。',
      en: '3 Medium findings (Plugins 45411 / 51192 / 57582): All stem solely from the self-signed certificate on the local test domain; resolved automatically with a trusted CA certificate in production.',
    },
    {
      zh: '1 項 Low（Plugin 10114 — ICMP Timestamp）：屬於作業系統網路層之預設回應行為，非 Web 應用程式本身弱點，於主機防火牆過濾即可緩解。',
      en: '1 Low finding (Plugin 10114 — ICMP Timestamp): An OS network-stack behavior unrelated to the Web Console itself; mitigated via host firewall policy.',
    },
  ] as LocalizedText[],
};
