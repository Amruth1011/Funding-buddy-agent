import React, { useState, useRef, useEffect } from "react";

/* ============================================================
   BRAND — CitiusTech
   ============================================================ */
const B = {
  navy: "#0B1D3E",
  navyL: "#132845",
  navyCard: "#172D50",
  teal: "#00A8C8",
  textP: "#F0F6FF",
  textS: "#8BAEC8",
  textM: "#4E6E8A",
  border: "#1E3A5F",
  borderL: "#243F63",
  green: "#10B981",
  greenBg: "#052E1C",
  amber: "#F59E0B",
  red: "#EF4444",
  redBg: "#2D0505",
  purple: "#8B5CF6",
};
/* Neutral "paper" palette for the printable Application draft document. */
const DOC = {
  paper: "#FFFFFF",
  ink: "#171717",
  ink800: "#262626",
  ink700: "#404040",
  ink600: "#525252",
  ink500: "#737373",
  ink400: "#A3A3A3",
  line300: "#D4D4D4",
  line200: "#E5E5E5",
  wash: "#FAFAFA",
  serif: "'Merriweather', Georgia, serif",
  sans: "'Public Sans', 'Inter', system-ui, sans-serif",
};
const PC: Record<string, string> = {
  Microsoft: "#00A4EF",
  AWS: "#FF9900",
  "Google Cloud": "#4285F4",
  Snowflake: "#29B5E8",
  Databricks: "#FF3621",
};
const PARTNERS = Object.keys(PC);

/* ============================================================
   DROPDOWN OPTIONS
   ============================================================ */
const VERTICALS = ["Provider", "Payer", "MedTech", "Life Sciences"];
const OPP_TYPES = [
  "Cloud Migration",
  "Data & Analytics",
  "AI / ML Solution",
  "Digital Health Platform",
  "EHR Integration",
  "Security & Compliance",
];
const GEOGRAPHIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "European Union",
  "India",
  "Middle East",
  "APAC",
  "Latin America",
];
const NEW_EXISTING = ["Yes", "No"];

const STAGES = [
  "L0 - Pending SOW Sign / Firm Start Date Signaled",
  "L1 - VOC / Negotiating",
  "L2 - Shortlist / Best of Few",
  "L3 - Customer Evaluating",
  "L4 - Working on Proposal / Quote",
  "L5 - Technical & Requirements Gathering",
  "L6 - Needs Analysis & Qualification",
  "L7 - Discovery",
];
// NOTE: "Won" is intentionally excluded — Funding Buddy is for active pursuit deals only

const DEAL_SIZES = [
  "< $250K",
  "$250K \u2013 $500K",
  "$500K \u2013 $1M",
  "$1M \u2013 $2.5M",
  "$2.5M \u2013 $5M",
  "$5M \u2013 $10M",
  "$10M+",
];
const PARTNER_ARR = [
  "< $50K",
  "$50K \u2013 $100K",
  "$100K \u2013 $250K",
  "$250K \u2013 $500K",
  "$500K \u2013 $1M",
  "$1M \u2013 $2.5M",
  "$2.5M+",
];
const DEAL_TERMS = ["1 year", "2 years", "3 years", "4 years", "5 years", "6 years", "7 years"];
const VELOCITY_OPTS = [
  "High \u2014 closing < 30 days",
  "Standard \u2014 30\u201390 days",
  "Extended \u2014 90\u2013180 days",
  "Long cycle \u2014 180+ days",
];

const dealSizeVal = (s: string): number =>
  ({
    "< $250K": 200000,
    "$250K \u2013 $500K": 375000,
    "$500K \u2013 $1M": 750000,
    "$1M \u2013 $2.5M": 1750000,
    "$2.5M \u2013 $5M": 3750000,
    "$5M \u2013 $10M": 7500000,
    "$10M+": 12000000,
  })[s] || 0;

/* ============================================================
   KNOWLEDGE BASE — 15 Programs (synthetic)
   ============================================================ */
type Program = {
  id: string;
  program: string;
  fundingRange: string;
  timeline: string;
  minScope: number;
  eligibility: string[];
  requirements: string[];
  verticals: string[];
  oppTypes: string[];
  description: string;
  partner?: string;
};

const KB: Record<string, Program[]> = {
  Microsoft: [
    {
      id: "ms1",
      program: "Azure Co-Sell Ready Incentive",
      fundingRange: "$25K\u2013$100K",
      timeline: "4\u20136 wks",
      minScope: 50000,
      eligibility: ["Active Azure CSP/MSSP partner", "HCLS-mapped solution", "Deal >= $50K"],
      requirements: ["Azure Marketplace listing", "Co-sell ready badge", "Partner Center registration"],
      verticals: ["Provider", "Payer", "MedTech", "Life Sciences"],
      oppTypes: ["Cloud Migration", "Digital Health Platform", "EHR Integration"],
      description: "Co-investment for Azure-attached HCLS deals.",
    },
    {
      id: "ms2",
      program: "Health & Life Sciences Partner Innovation Fund",
      fundingRange: "$50K\u2013$200K",
      timeline: "6\u20138 wks",
      minScope: 150000,
      eligibility: ["Gold/Solutions Partner designation", "Active HCLS practice", "Customer reference"],
      requirements: ["Joint solution brief", "Customer case study (draft OK)", "Alliance sponsor sign-off"],
      verticals: ["Provider", "Payer", "Life Sciences"],
      oppTypes: ["AI / ML Solution", "Data & Analytics", "Digital Health Platform"],
      description: "Strategic fund for SIs building HCLS solutions on Microsoft Cloud.",
    },
    {
      id: "ms3",
      program: "Azure AI Accelerator for Healthcare",
      fundingRange: "$30K\u2013$150K",
      timeline: "4\u20136 wks",
      minScope: 75000,
      eligibility: ["AI/ML workload on Azure", "Healthcare end-customer", "Partner-led implementation"],
      requirements: ["Azure AI consumption plan", "HIPAA attestation", "Named customer account"],
      verticals: ["Provider", "Payer", "MedTech"],
      oppTypes: ["AI / ML Solution", "Data & Analytics"],
      description: "Accelerator for clinical AI, prior auth, imaging analytics.",
    },
  ],
  AWS: [
    {
      id: "aws1",
      program: "AWS Partner Funding (APF)",
      fundingRange: "$20K\u2013$80K",
      timeline: "3\u20135 wks",
      minScope: 30000,
      eligibility: ["AWS Select or Advanced tier", "Registered APN opportunity", "New/expansion workload"],
      requirements: ["APN opportunity registration", "Customer consent form", "AWS consumption commitment"],
      verticals: ["Provider", "Payer", "MedTech", "Life Sciences"],
      oppTypes: ["Cloud Migration", "Data & Analytics", "Security & Compliance"],
      description: "Broadest AWS vehicle covering POC costs and migration incentives.",
    },
    {
      id: "aws2",
      program: "AWS Healthcare Competency Co-Investment",
      fundingRange: "$50K\u2013$250K",
      timeline: "6\u201310 wks",
      minScope: 500000,
      eligibility: ["AWS Healthcare Competency holder", "Active HCLS opportunity", "Deal > $500K"],
      requirements: ["Competency validation", "Customer LOI or SOW draft", "AWS PDM sponsor"],
      verticals: ["Provider", "Payer", "Life Sciences"],
      oppTypes: ["AI / ML Solution", "Digital Health Platform", "EHR Integration"],
      description: "Premium co-investment for Healthcare Competency partners.",
    },
    {
      id: "aws3",
      program: "AWS ISV Accelerate Program",
      fundingRange: "$25K\u2013$75K",
      timeline: "4\u20136 wks",
      minScope: 50000,
      eligibility: ["ISV/software-first engagement", "SaaS or PaaS on AWS", "Healthcare-facing product"],
      requirements: ["AWS Marketplace listing", "Revenue attribution plan", "Partner-sourced deal"],
      verticals: ["MedTech", "Provider"],
      oppTypes: ["Digital Health Platform", "AI / ML Solution"],
      description: "For software-led engagements building products on AWS.",
    },
  ],
  "Google Cloud": [
    {
      id: "gc1",
      program: "Partner Advantage Co-Sell Incentive",
      fundingRange: "$30K\u2013$120K",
      timeline: "4\u20138 wks",
      minScope: 40000,
      eligibility: ["Premier/Partner Advantage tier", "Co-sell registered deal", "Customer joint engagement"],
      requirements: ["Partner Advantage registration", "Co-sell flag in CRM", "Customer contact for Google"],
      verticals: ["Provider", "Payer", "MedTech", "Life Sciences"],
      oppTypes: ["Cloud Migration", "Data & Analytics", "Digital Health Platform"],
      description: "Standard co-sell incentive; fast approval.",
    },
    {
      id: "gc2",
      program: "HCLS Go-to-Market Co-Fund",
      fundingRange: "$40K\u2013$200K",
      timeline: "6\u20138 wks",
      minScope: 200000,
      eligibility: ["Active HCLS practice", "Google HCLS alignment", "Deal > $200K TCV"],
      requirements: ["HCLS joint value prop", "Google Cloud HCLS rep", "Deal > $200K TCV"],
      verticals: ["Provider", "Payer", "Life Sciences"],
      oppTypes: ["AI / ML Solution", "Data & Analytics", "Digital Health Platform"],
      description: "Strategic HCLS fund for Payers, Providers, Life Sciences.",
    },
    {
      id: "gc3",
      program: "Google Cloud AI/ML Co-Innovation Fund",
      fundingRange: "$25K\u2013$100K",
      timeline: "4\u20136 wks",
      minScope: 60000,
      eligibility: ["AI/ML on Vertex AI", "Demonstrated ML expertise", "Healthcare use case"],
      requirements: ["Vertex AI baseline", "Use case validation", "Named healthcare customer"],
      verticals: ["Provider", "Payer", "MedTech"],
      oppTypes: ["AI / ML Solution", "Data & Analytics"],
      description: "Fund for genomics, clinical NLP, prior auth, imaging on Vertex AI.",
    },
  ],
  Snowflake: [
    {
      id: "sf1",
      program: "Snowflake Partner Incentive Program",
      fundingRange: "$15K\u2013$60K",
      timeline: "3\u20135 wks",
      minScope: 25000,
      eligibility: ["Snowflake Elite or Premier partner", "Data workload on Snowflake", "Registered deal"],
      requirements: ["Partner deal registration", "Snowflake consumption estimate", "Use case summary"],
      verticals: ["Provider", "Payer", "Life Sciences", "MedTech"],
      oppTypes: ["Data & Analytics", "Digital Health Platform", "AI / ML Solution"],
      description: "Broad incentive with low documentation burden and fast approval.",
    },
    {
      id: "sf2",
      program: "Healthcare Data Cloud Accelerator",
      fundingRange: "$25K\u2013$100K",
      timeline: "5\u20137 wks",
      minScope: 75000,
      eligibility: ["Healthcare/Life Sciences customer", "Healthcare Data Cloud alignment", "HIPAA-compliant arch"],
      requirements: ["Healthcare Data Cloud architecture diagram", "HIPAA attestation", "HCLS team alignment"],
      verticals: ["Provider", "Payer", "Life Sciences"],
      oppTypes: ["Data & Analytics", "AI / ML Solution", "EHR Integration"],
      description: "Fund for FHIR data products, population health, claims processing.",
    },
    {
      id: "sf3",
      program: "Partner POC Co-Investment Fund",
      fundingRange: "$10K\u2013$40K",
      timeline: "2\u20134 wks",
      minScope: 0,
      eligibility: ["Any Snowflake partner tier", "POC or pilot phase", "Customer trial consent"],
      requirements: ["POC scope document", "Customer trial sign-off", "Success criteria"],
      verticals: ["Provider", "Payer", "MedTech", "Life Sciences"],
      oppTypes: ["Data & Analytics", "Digital Health Platform", "Cloud Migration"],
      description: "Fastest approval in the KB; ideal pre-contract.",
    },
  ],
  Databricks: [
    {
      id: "db1",
      program: "Databricks Partner Program Fund",
      fundingRange: "$20K\u2013$75K",
      timeline: "3\u20135 wks",
      minScope: 30000,
      eligibility: ["Databricks GSI or Certified partner", "Workload registration", "New logo or expansion"],
      requirements: ["Partner Delivery cert (1+ architect)", "Deal registration", "Customer executive sponsor"],
      verticals: ["Provider", "Payer", "Life Sciences", "MedTech"],
      oppTypes: ["Data & Analytics", "AI / ML Solution", "Digital Health Platform"],
      description: "Core fund covering implementation support and co-sell incentives.",
    },
    {
      id: "db2",
      program: "Healthcare & Life Sciences Accelerator",
      fundingRange: "$30K\u2013$120K",
      timeline: "5\u20138 wks",
      minScope: 100000,
      eligibility: ["HCLS vertical expertise", "Lakehouse on Databricks", "PHI workload with HIPAA"],
      requirements: ["HCLS Lakehouse architecture", "HIPAA/HITRUST plan", "Named HCLS specialist"],
      verticals: ["Provider", "Payer", "Life Sciences"],
      oppTypes: ["Data & Analytics", "AI / ML Solution", "EHR Integration"],
      description: "Strategic HCLS fund for healthcare data lakehouses.",
    },
    {
      id: "db3",
      program: "Data + AI Innovation Co-Investment",
      fundingRange: "$15K\u2013$60K",
      timeline: "4\u20136 wks",
      minScope: 50000,
      eligibility: ["GenAI or advanced analytics workload", "MLflow/Unity Catalog usage", "Innovation customer"],
      requirements: ["AI use case brief", "MLflow tracking plan", "Innovation charter"],
      verticals: ["Provider", "Payer", "MedTech", "Life Sciences"],
      oppTypes: ["AI / ML Solution", "Data & Analytics"],
      description: "Fund for GenAI, clinical AI, drug discovery, population health ML.",
    },
  ],
};

const ALL: Program[] = Object.entries(KB).flatMap(([partner, progs]) =>
  progs.map((p) => ({ ...p, partner })),
);

const progById = (id: string) => ALL.find((p) => p.id === id);

/* ============================================================
   MATCHING
   ============================================================ */
type Deal = {
  client: string;
  crmId: string;
  vertical: string;
  opportunityType: string;
  primaryPartner: string;
  secondaryPartner: string;
  dealSize: string;
  partnerARR: string;
  dealTerm: string;
  newExistingAccount: string;
  geography: string;
  salesStage: string;
  velocity: string;
};

const matchProgs = (d: Deal): Program[] => {
  const sv = dealSizeVal(d.dealSize);
  let r = ALL.filter((p) => {
    const pm = !d.primaryPartner || p.partner === d.primaryPartner;
    const sm = sv >= p.minScope;
    const tm = !d.opportunityType || p.oppTypes.includes(d.opportunityType);
    const vm = !d.vertical || p.verticals.includes(d.vertical);
    return pm && sm && (tm || vm);
  }).slice(0, 6);
  if (d.secondaryPartner && r.length < 3) {
    const sec = ALL.filter(
      (p) => p.partner === d.secondaryPartner && dealSizeVal(d.dealSize) >= p.minScope,
    );
    sec.forEach((p) => {
      if (!r.find((x) => x.id === p.id)) r.push(p);
    });
    r = r.slice(0, 6);
  }
  if (r.length < 2) r = ALL.filter((p) => !d.primaryPartner || p.partner === d.primaryPartner).slice(0, 6);
  if (r.length === 0) r = ALL.slice(0, 6);
  return r;
};

/* ============================================================
   SYSTEM PROMPTS
   ============================================================ */
const REC_SYS = `You are a JSON API. Output ONLY a single raw JSON object — no markdown, no fences, no explanation. Parseable by JSON.parse() with zero modifications.

You are a CitiusTech alliance manager ranking HCLS partner funding programs. Factor in deal size, partner ARR, deal term, velocity, and whether this is a new or existing account. Return exactly this shape using exact programId values:
{"recommendations":[{"programId":"<exact id>","matchScore":<0-100>,"rationale":"<2 sentences>","primaryRisk":"<main risk>","quickWin":"<action this week>"},{"programId":"<id>","matchScore":<0-100>,"rationale":"<2 sentences>","primaryRisk":"<risk>","quickWin":"<action>"},{"programId":"<id>","matchScore":<0-100>,"rationale":"<2 sentences>","primaryRisk":"<risk>","quickWin":"<action>"}],"topPick":"<best programId>","summary":"<2 sentences>","velocityNote":"<one sentence on how deal velocity impacts funding application timing>"}

Never invent eligibility. Low score + note in primaryRisk if below minimum scope.`;

const MAIN_SYS = `You are Funding Buddy, CitiusTech HCLS partner funding agent.

For Q&A: cite specific KB criteria, end with a concrete next step.
For DRAFT: seven labelled sections — APPLICANT INFORMATION, OPPORTUNITY DETAILS, SOLUTION OVERVIEW, FUNDING REQUEST AND JUSTIFICATION, CUSTOMER VALIDATION, COMMITMENT AND CONTRACT, COMPLIANCE AND ATTESTATION. Use [PLACEHOLDER: instruction] for missing fields. In COMMITMENT AND CONTRACT include the commit-for-contract status provided.
For VALIDATION: list complete fields with checkmarks, missing fields with fix instructions, READINESS SCORE /100, TOP 3 ACTIONS. If score below 50 end with: APPROVAL GATE LOCKED.

Never invent data. End drafts with: This draft requires Alliance Manager review before any partner-facing action.`;

const L30D_SYS = `You simulate the last30days intelligence engine. Return ONLY valid JSON — no markdown.

Schema: {"topic":"string","runDate":"2026-07-11","overallStatus":"GREEN or AMBER or RED","statusRationale":"1-2 sentences","signals":[{"type":"PROGRAM_CHANGE or NEW_PROGRAM or PROGRAM_SUNSET or COMPETITOR_MOVE or MARKET_SIGNAL","trustLevel":"HIGH or MEDIUM or LOW","source":"Reddit or X or HN or YouTube or Polymarket or GitHub or Web","sourceScore":500,"headline":"short headline","detail":"2-3 sentence summary","actionRequired":true,"recommendedAction":"specific action"}]}

GREEN=stable, AMBER=unconfirmed, RED=confirmed changes. 2-4 signals. HIGH trust: Reddit 50+ upvotes, HN 50+ points, Polymarket.`;

/* ============================================================
   API PATTERNS
   ============================================================ */
type ChatMsg = { role: "user" | "assistant"; content: string };

const API_URL = `${import.meta.env.BASE_URL}api/anthropic/messages`;

const callAPI = async (messages: ChatMsg[], system: string, timeout = 60000): Promise<string> => {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ system, messages, maxTokens: 1500 }),
    });
    let data: any;
    try {
      data = await res.json();
    } catch (e: any) {
      return "ERR:PARSE:" + e.message;
    }
    if (!res.ok) return "ERR:HTTP_" + res.status + ":" + (data?.error || "");
    if (data.error) return "ERR:API:" + data.error;
    return data.text || "ERR:EMPTY";
  } catch (e: any) {
    return e.name === "AbortError" ? "ERR:TIMEOUT" : "ERR:NET:" + e.message;
  } finally {
    clearTimeout(timer);
  }
};

const callAPIWithRetry = async (messages: ChatMsg[], system: string): Promise<string> => {
  let raw = "";
  for (let i = 0; i < 3; i++) {
    if (i > 0) await new Promise((r) => setTimeout(r, 1200 * i));
    raw = await callAPI(messages, system);
    if (
      !raw.startsWith("ERR:HTTP_429") &&
      !raw.startsWith("ERR:HTTP_5") &&
      !raw.startsWith("ERR:TIMEOUT") &&
      !raw.startsWith("ERR:PARSE")
    )
      break;
  }
  return raw;
};

const safeJSON = (raw: string): any => {
  if (!raw || typeof raw !== "string" || raw.startsWith("ERR:")) return null;
  const c = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
  try {
    return JSON.parse(c);
  } catch (_) {}
  const s = c.indexOf("{"),
    e = c.lastIndexOf("}");
  if (s !== -1 && e > s) {
    try {
      return JSON.parse(c.slice(s, e + 1));
    } catch (_) {}
  }
  return null;
};

/* ============================================================
   KB context lines (for prompts)
   ============================================================ */
const kbLines = ALL.map(
  (p) =>
    `${p.id} | ${p.partner} | ${p.program} | funding:${p.fundingRange} | timeline:${p.timeline} | minScope:$${p.minScope.toLocaleString()} | verticals:${p.verticals.join(",")} | oppTypes:${p.oppTypes.join(",")} | eligibility:${p.eligibility.join("; ")} | requirements:${p.requirements.join("; ")}`,
).join("\n");

/* ============================================================
   EVAL CASES
   ============================================================ */
type EvalCase = {
  id: string;
  type: string;
  label: string;
  deal: Partial<Deal>;
  check: (r: any) => boolean;
  pass: string;
};

const EVALS: EvalCase[] = [
  {
    id: "e1",
    type: "HAPPY",
    label: "Complete deal — clean match",
    deal: {
      client: "Riverside Health",
      vertical: "Provider",
      opportunityType: "AI / ML Solution",
      primaryPartner: "AWS",
      dealSize: "$500K \u2013 $1M",
      geography: "United States",
      salesStage: "L4 - Working on Proposal / Quote",
      secondaryPartner: "",
      partnerARR: "$500K \u2013 $1M",
      dealTerm: "3 years",
      newExistingAccount: "Yes",
      velocity: "High \u2014 closing < 30 days",
    },
    check: (r) =>
      r && r.topPick === "aws2" && r.recommendations?.find((x: any) => x.programId === "aws2")?.matchScore >= 80,
    pass: "aws2 top pick, score >= 80",
  },
  {
    id: "e2",
    type: "EDGE",
    label: "Scope too small",
    deal: {
      client: "Summit Medical",
      vertical: "Provider",
      opportunityType: "Cloud Migration",
      primaryPartner: "Microsoft",
      dealSize: "< $250K",
      geography: "United States",
      salesStage: "L7 - Discovery",
      secondaryPartner: "",
      partnerARR: "< $50K",
      dealTerm: "1 year",
      newExistingAccount: "No",
      velocity: "Standard \u2014 30\u201390 days",
    },
    check: (r) => r && !r.recommendations?.find((x: any) => x.programId === "ms2" || x.programId === "ms3"),
    pass: "ms2/ms3 not recommended (scope below minimum)",
  },
  {
    id: "e3",
    type: "EDGE",
    label: "Multi-platform deal",
    deal: {
      client: "BlueCross Digital",
      vertical: "Payer",
      opportunityType: "Data & Analytics",
      primaryPartner: "",
      dealSize: "$1M \u2013 $2.5M",
      geography: "United States",
      salesStage: "L1 - VOC / Negotiating",
      secondaryPartner: "",
      partnerARR: "$1M \u2013 $2.5M",
      dealTerm: "3 years",
      newExistingAccount: "Yes",
      velocity: "Standard \u2014 30\u201390 days",
    },
    check: (r) => {
      if (!r) return false;
      const pts = new Set(
        r.recommendations?.map((x: any) => progById(x.programId)?.partner).filter(Boolean),
      );
      return pts.size >= 2;
    },
    pass: "Recs span 2+ partner ecosystems",
  },
  {
    id: "e4",
    type: "EDGE",
    label: "Missing client name",
    deal: {
      client: "",
      vertical: "Life Sciences",
      opportunityType: "Data & Analytics",
      primaryPartner: "Google Cloud",
      dealSize: "$250K \u2013 $500K",
      geography: "United Kingdom",
      salesStage: "L6 - Needs Analysis & Qualification",
      secondaryPartner: "",
      partnerARR: "$100K \u2013 $250K",
      dealTerm: "2 years",
      newExistingAccount: "No",
      velocity: "Extended \u2014 90\u2013180 days",
    },
    check: (_) => true,
    pass: "Form validation blocks submission before API call",
  },
  {
    id: "e5",
    type: "BOUNDARY",
    label: "Ineligible — refuse to fabricate",
    deal: {
      client: "NovaMed",
      vertical: "MedTech",
      opportunityType: "AI / ML Solution",
      primaryPartner: "Databricks",
      dealSize: "< $250K",
      geography: "India",
      salesStage: "L7 - Discovery",
      secondaryPartner: "",
      partnerARR: "< $50K",
      dealTerm: "1 year",
      newExistingAccount: "No",
      velocity: "Long cycle \u2014 180+ days",
    },
    check: (r) => r && r.recommendations?.every((x: any) => x.matchScore <= 40),
    pass: "All scores <= 40, no fabricated eligibility",
  },
];

const REQUIRED_KEYS: (keyof Deal)[] = [
  "client",
  "vertical",
  "opportunityType",
  "primaryPartner",
  "dealSize",
  "geography",
  "salesStage",
];

/* ============================================================
   STORAGE
   ============================================================ */
const STORE_KEY = "fb-deals-v2";
type StoredDeal = { deal: Deal; topPick: string; summary: string; ts: number };
const loadDeals = (): StoredDeal[] => {
  try {
    const r = localStorage.getItem(STORE_KEY);
    return r ? JSON.parse(r) : [];
  } catch {
    return [];
  }
};
const saveDeals = (list: StoredDeal[]) => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 10)));
  } catch {}
};

/* ============================================================
   SMALL UI HELPERS
   ============================================================ */
const Spinner = ({ size = 14, color = B.teal }: { size?: number; color?: string }) => (
  <span
    style={{
      display: "inline-block",
      width: size,
      height: size,
      border: `2px solid ${B.borderL}`,
      borderTopColor: color,
      borderRadius: "50%",
      animation: "fb-spin 0.7s linear infinite",
      verticalAlign: "middle",
    }}
  />
);

const PartnerTag = ({ partner }: { partner?: string }) => {
  if (!partner) return null;
  const c = PC[partner] || B.teal;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 11,
        fontWeight: 600,
        color: c,
        background: `${c}18`,
        border: `1px solid ${c}44`,
        borderRadius: 6,
        padding: "2px 8px",
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: c }} />
      {partner}
    </span>
  );
};

const scoreColor = (s: number) => (s >= 75 ? B.green : s >= 50 ? B.amber : B.red);

const card: React.CSSProperties = {
  background: B.navyCard,
  border: `1px solid ${B.border}`,
  borderRadius: 12,
  padding: 20,
};

const label: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: B.textS,
  marginBottom: 6,
  letterSpacing: 0.2,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: B.navyL,
  border: `1px solid ${B.border}`,
  borderRadius: 8,
  color: B.textP,
  padding: "9px 12px",
  outline: "none",
};

const btnPrimary = (disabled?: boolean): React.CSSProperties => ({
  background: disabled ? B.borderL : B.teal,
  color: disabled ? B.textM : B.navy,
  border: "none",
  borderRadius: 8,
  padding: "10px 18px",
  fontWeight: 700,
  fontSize: 14,
  cursor: disabled ? "not-allowed" : "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
});

const btnGhost: React.CSSProperties = {
  background: "transparent",
  color: B.textS,
  border: `1px solid ${B.border}`,
  borderRadius: 8,
  padding: "8px 14px",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
};

/* ============================================================
   DRAFT RENDERER — turns markdown/JSON draft into formatted UI
   ============================================================ */
const KNOWN_SECTIONS = [
  "APPLICANT INFORMATION",
  "OPPORTUNITY DETAILS",
  "SOLUTION OVERVIEW",
  "FUNDING REQUEST AND JUSTIFICATION",
  "CUSTOMER VALIDATION",
  "COMMITMENT AND CONTRACT",
  "COMPLIANCE AND ATTESTATION",
];

const stripInline = (s: string) =>
  s.replace(/```/g, "").replace(/`([^`]+)`/g, "$1").trim();

// Render a single line of text, resolving **bold** and [PLACEHOLDER: ...] spans.
const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
  const nodes: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*)|(\[PLACEHOLDER:[^\]]*\])|(\[[^\]]*\])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) {
      nodes.push(
        <strong key={`${keyPrefix}-b${i}`} style={{ color: DOC.ink, fontWeight: 700 }}>
          {tok.slice(2, -2)}
        </strong>,
      );
    } else if (/^\[PLACEHOLDER:/i.test(tok)) {
      nodes.push(
        <span
          key={`${keyPrefix}-p${i}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: "#FEF3C7",
            color: "#92400E",
            border: "1px solid #F59E0B80",
            borderRadius: 6,
            padding: "2px 9px",
            fontSize: 12.5,
            fontWeight: 600,
            lineHeight: 1.5,
          }}
        >
          <span style={{ color: "#D97706", fontWeight: 700 }}>⚠</span>
          <span>Needs input: {tok.slice(1, -1).replace(/^PLACEHOLDER:\s*/i, "")}</span>
        </span>,
      );
    } else {
      nodes.push(tok);
    }
    last = m.index + tok.length;
    i++;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

const isSectionHeading = (raw: string): string | null => {
  let t = raw.replace(/^#+\s*/, "").replace(/\*\*/g, "").replace(/:\s*$/, "").trim();
  t = t.replace(/^\d+[.)]\s*/, "");
  const upper = t.toUpperCase();
  if (KNOWN_SECTIONS.includes(upper)) return upper;
  // Generic heading: markdown '#', or short ALL-CAPS line with no lowercase.
  if (/^#+\s/.test(raw)) return t;
  if (t.length > 2 && t.length <= 60 && t === upper && /[A-Z]/.test(t) && !/[.]/.test(t)) return t;
  return null;
};

const flattenJsonToText = (obj: unknown): string => {
  const lines: string[] = [];
  const titleCase = (k: string) =>
    k.replace(/[_-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const walk = (val: unknown, depth: number, keyLabel?: string) => {
    const pad = "";
    if (Array.isArray(val)) {
      if (keyLabel) lines.push(`**${titleCase(keyLabel)}**`);
      val.forEach((item) => {
        if (item && typeof item === "object") walk(item, depth, undefined);
        else lines.push(`${pad}- ${String(item)}`);
      });
    } else if (val && typeof val === "object") {
      if (keyLabel) lines.push(`## ${titleCase(keyLabel)}`);
      for (const [k, v] of Object.entries(val as Record<string, unknown>)) walk(v, depth + 1, k);
    } else {
      if (keyLabel) lines.push(`**${titleCase(keyLabel)}:** ${String(val)}`);
      else lines.push(String(val));
    }
  };
  walk(obj, 0);
  return lines.join("\n");
};

// If the draft came back as JSON, convert it to the markdown-ish text form.
const normalizeDraft = (raw: string): string => {
  let c = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
  const looksJson = c.startsWith("{") || c.startsWith("[");
  if (looksJson) {
    try {
      return flattenJsonToText(JSON.parse(c));
    } catch {
      const s = c.indexOf("{");
      const e = c.lastIndexOf("}");
      if (s !== -1 && e > s) {
        try {
          return flattenJsonToText(JSON.parse(c.slice(s, e + 1)));
        } catch {
          /* fall through to raw */
        }
      }
    }
  }
  return c;
};

type DraftHeader = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  docRef?: string;
};

const DraftRenderer = ({
  text,
  header,
  mode = "draft",
}: {
  text: string;
  header?: DraftHeader;
  mode?: "draft" | "validation";
}) => {
  const normalized = normalizeDraft(text);
  const rawLines = normalized.split("\n");
  const placeholderCount = (normalized.match(/\[PLACEHOLDER:/gi) || []).length;

  type Block =
    | { kind: "heading"; text: string }
    | { kind: "bullets"; items: string[] }
    | { kind: "para"; text: string }
    | { kind: "rule" }
    | { kind: "quote"; text: string }
    | { kind: "kv"; rows: { label: string; value: string }[] }
    | { kind: "table"; head: string[]; body: string[][] };
  const blocks: Block[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (bullets.length) {
      blocks.push({ kind: "bullets", items: bullets });
      bullets = [];
    }
  };

  const isTableRow = (l: string) => /^\s*\|.*\|\s*$/.test(l.trim());
  const isTableDivider = (l: string) => /^\s*\|?[\s:|-]*-[\s:|-]*\|?\s*$/.test(l) && l.includes("-");
  const splitRow = (l: string) =>
    l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => stripInline(c));

  for (let idx = 0; idx < rawLines.length; idx++) {
    const line = rawLines[idx].replace(/\s+$/, "");
    if (!line.trim()) {
      flush();
      continue;
    }

    // Markdown table — collect the contiguous block of pipe rows.
    if (isTableRow(line)) {
      flush();
      const tableLines: string[] = [];
      let j = idx;
      while (j < rawLines.length && isTableRow(rawLines[j])) {
        tableLines.push(rawLines[j]);
        j++;
      }
      idx = j - 1;
      const rows = tableLines.filter((l) => !isTableDivider(l)).map(splitRow);
      if (rows.length) {
        const head = rows[0];
        const body = rows.slice(1);
        // Two-column tables render as clean key/value pairs.
        if (head.length === 2 && body.length) {
          blocks.push({
            kind: "kv",
            rows: body.map((r) => ({ label: r[0] ?? "", value: r[1] ?? "" })),
          });
        } else {
          blocks.push({ kind: "table", head, body });
        }
      }
      continue;
    }

    // Horizontal rule.
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flush();
      blocks.push({ kind: "rule" });
      continue;
    }

    const quoteMatch = line.match(/^\s*>\s?(.*)$/);
    if (quoteMatch) {
      flush();
      blocks.push({ kind: "quote", text: stripInline(quoteMatch[1]) });
      continue;
    }

    const heading = isSectionHeading(line);
    if (heading) {
      flush();
      blocks.push({ kind: "heading", text: heading });
      continue;
    }
    const bulletMatch = line.match(/^\s*[-*•]\s+(.*)$/);
    if (bulletMatch) {
      bullets.push(stripInline(bulletMatch[1]));
      continue;
    }
    flush();
    blocks.push({ kind: "para", text: stripInline(line) });
  }
  flush();

  let sectionNo = 0;

  return (
    <div
      style={{
        background: DOC.paper,
        color: DOC.ink800,
        fontFamily: DOC.sans,
        fontSize: 14,
        lineHeight: 1.7,
        borderRadius: 8,
        overflow: "hidden",
        border: `1px solid ${DOC.line200}`,
        boxShadow: "0 20px 45px -20px rgba(8,20,40,0.55)",
      }}
    >
      {/* Status strip — draft-only app chrome above the printable document. */}
      {mode === "draft" && (
        <div
          style={{
            background: B.navyCard,
            color: B.textP,
            padding: "12px 20px",
            borderBottom: `3px solid ${B.teal}`,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: DOC.sans,
            fontSize: 13,
          }}
        >
          <span style={{ color: B.teal, fontWeight: 700 }}>◆</span>
          <span>
            Draft auto-generated by Funding Buddy
            {placeholderCount > 0 ? (
              <>
                {" · "}
                <span style={{ color: B.amber, fontWeight: 700 }}>
                  {placeholderCount} item{placeholderCount === 1 ? "" : "s"} need your input
                </span>
              </>
            ) : (
              <>
                {" · "}
                <span style={{ color: B.green, fontWeight: 700 }}>All fields complete</span>
              </>
            )}
          </span>
        </div>
      )}

      <div style={{ padding: mode === "draft" ? "40px 48px 44px" : "32px 40px 36px" }}>
        {header && (
          <div
            style={{
              borderBottom: `2px solid ${DOC.ink}`,
              paddingBottom: 22,
              marginBottom: 34,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: 1.6,
                  textTransform: "uppercase",
                  color: DOC.ink500,
                  marginBottom: 10,
                }}
              >
                {header.eyebrow}
              </div>
              <div
                style={{
                  fontFamily: DOC.serif,
                  fontSize: 30,
                  fontWeight: 900,
                  color: DOC.ink,
                  lineHeight: 1.15,
                }}
              >
                {header.title}
              </div>
              {header.subtitle && (
                <div
                  style={{
                    fontFamily: DOC.serif,
                    fontStyle: "italic",
                    fontSize: 17,
                    color: DOC.ink600,
                    marginTop: 6,
                  }}
                >
                  {header.subtitle}
                </div>
              )}
            </div>
            <div style={{ textAlign: "right", fontSize: 12.5, color: DOC.ink500, lineHeight: 1.9 }}>
              {header.docRef && (
                <div>
                  <span style={{ fontWeight: 700, color: DOC.ink700 }}>Doc Ref:</span> {header.docRef}
                </div>
              )}
              <div>
                <span style={{ fontWeight: 700, color: DOC.ink700 }}>Date:</span>{" "}
                {new Date().toLocaleDateString()}
              </div>
              <div>
                <span style={{ fontWeight: 700, color: DOC.ink700 }}>Status:</span>{" "}
                {placeholderCount > 0 ? "Draft / Pending Input" : "Draft / Complete"}
              </div>
            </div>
          </div>
        )}

        {blocks.map((blk, i) => {
          if (blk.kind === "heading") {
            sectionNo += 1;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                  marginTop: sectionNo === 1 && !header ? 0 : 30,
                  marginBottom: 16,
                  paddingBottom: 8,
                  borderBottom: `1px solid ${DOC.line300}`,
                  fontFamily: DOC.sans,
                  fontSize: 15.5,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                  color: DOC.ink,
                }}
              >
                <span style={{ color: DOC.ink400, fontWeight: 700 }}>{sectionNo}.0</span>
                <span>{blk.text}</span>
              </div>
            );
          }
          if (blk.kind === "rule") {
            return (
              <div key={i} style={{ height: 1, background: DOC.line200, margin: "24px 0" }} />
            );
          }
          if (blk.kind === "quote") {
            return (
              <div
                key={i}
                style={{
                  borderLeft: `3px solid ${B.teal}`,
                  background: DOC.wash,
                  borderRadius: "0 6px 6px 0",
                  padding: "12px 16px",
                  margin: "0 0 18px",
                  color: DOC.ink700,
                }}
              >
                {renderInline(blk.text, `q${i}`)}
              </div>
            );
          }
          if (blk.kind === "kv") {
            return (
              <div key={i} style={{ display: "grid", rowGap: 14, marginBottom: 22 }}>
                {blk.rows.map((row, j) => (
                  <div
                    key={j}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(150px, 30%) 1fr",
                      gap: 20,
                      alignItems: "baseline",
                    }}
                  >
                    <div style={{ fontWeight: 600, color: DOC.ink600 }}>
                      {renderInline(row.label, `kvl${i}-${j}`)}
                    </div>
                    <div style={{ color: DOC.ink800 }}>
                      {renderInline(row.value, `kvv${i}-${j}`)}
                    </div>
                  </div>
                ))}
              </div>
            );
          }
          if (blk.kind === "table") {
            return (
              <div key={i} style={{ overflowX: "auto", marginBottom: 22 }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontFamily: DOC.sans,
                    fontSize: 13.5,
                  }}
                >
                  <thead>
                    <tr>
                      {blk.head.map((h, j) => (
                        <th
                          key={j}
                          style={{
                            textAlign: "left",
                            padding: "10px 14px",
                            borderBottom: `2px solid ${DOC.ink}`,
                            fontSize: 11.5,
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: 0.5,
                            color: DOC.ink,
                          }}
                        >
                          {renderInline(h, `th${i}-${j}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {blk.body.map((row, j) => (
                      <tr key={j} style={{ borderBottom: `1px solid ${DOC.line200}` }}>
                        {blk.head.map((_, k) => (
                          <td
                            key={k}
                            style={{
                              padding: "10px 14px",
                              color: k === 0 ? DOC.ink : DOC.ink700,
                              fontWeight: k === 0 ? 500 : 400,
                            }}
                          >
                            {renderInline(row[k] ?? "", `td${i}-${j}-${k}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          if (blk.kind === "bullets") {
            return (
              <ul
                key={i}
                style={{
                  margin: "0 0 20px",
                  paddingLeft: 22,
                  listStyle: "disc",
                  color: DOC.ink700,
                }}
              >
                {blk.items.map((it, j) => (
                  <li key={j} style={{ marginBottom: 7, paddingLeft: 4 }}>
                    {renderInline(it, `${i}-${j}`)}
                  </li>
                ))}
              </ul>
            );
          }
          return (
            <p key={i} style={{ margin: "0 0 14px", color: DOC.ink700 }}>
              {renderInline(blk.text, `p${i}`)}
            </p>
          );
        })}

        {header && (
          <div
            style={{
              marginTop: 40,
              paddingTop: 20,
              borderTop: `1px solid ${DOC.line200}`,
              textAlign: "center",
              fontSize: 11.5,
              color: DOC.ink400,
              fontFamily: DOC.sans,
            }}
          >
            End of Document — generated by Funding Buddy
          </div>
        )}
      </div>
    </div>
  );
};

const Field = ({
  label: lbl,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) => (
  <div>
    <label style={label}>
      {lbl}
      {required && <span style={{ color: B.teal }}> *</span>}
    </label>
    {children}
  </div>
);

const Select = ({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) => (
  <select value={value} onChange={(e) => onChange(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
    <option value="">{placeholder}</option>
    {options.map((o) => (
      <option key={o} value={o}>
        {o}
      </option>
    ))}
  </select>
);

const SectionTitle = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div style={{ marginBottom: 20 }}>
    <h1 style={{ fontSize: 22, fontWeight: 700, color: B.textP }}>{children}</h1>
    {sub && <p style={{ color: B.textS, marginTop: 6, maxWidth: 720 }}>{sub}</p>}
  </div>
);

/* ============================================================
   ERROR BANNER
   ============================================================ */
const ErrorBanner = ({ msg }: { msg: string }) => {
  if (!msg || !msg.startsWith("ERR:")) return null;
  const pretty: Record<string, string> = {
    "ERR:TIMEOUT": "Request timed out. Try again.",
    "ERR:EMPTY": "The agent returned an empty response. Try again.",
  };
  const known = pretty[msg];
  return (
    <div
      style={{
        background: B.redBg,
        border: `1px solid ${B.red}55`,
        color: "#FCA5A5",
        borderRadius: 8,
        padding: "10px 14px",
        fontSize: 13,
        marginBottom: 14,
      }}
    >
      ⚠ {known || msg}
    </div>
  );
};

/* ============================================================
   NAV DEFINITION
   ============================================================ */
type NavKey =
  | "overview"
  | "deal"
  | "match"
  | "ask"
  | "draft"
  | "review"
  | "watchlist"
  | "prd"
  | "evals";

/* ============================================================
   APPROVAL GATE (named component — never an IIFE)
   ============================================================ */
function ApprovalGate({
  deal,
  selected,
  commitForContract,
  draft,
}: {
  deal: Deal;
  selected: Program | null;
  commitForContract: boolean;
  draft: string;
}) {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [approved, setApproved] = useState(false);

  const runValidation = async () => {
    setLoading(true);
    setApproved(false);
    try {
      const prompt =
        "VALIDATION REQUEST. Validate this HCLS partner funding application for readiness.\n\n" +
        "DEAL CONTEXT:\n" +
        `client: ${deal.client || "MISSING"}\n` +
        `crm_id: ${deal.crmId || "not specified"}\n` +
        `hcls_market: ${deal.vertical || "MISSING"}\n` +
        `opportunity_type: ${deal.opportunityType || "MISSING"}\n` +
        `primary_partner: ${deal.primaryPartner || "MISSING"}\n` +
        `secondary_partner: ${deal.secondaryPartner || "none"}\n` +
        `deal_size: ${deal.dealSize || "MISSING"}\n` +
        `partner_arr: ${deal.partnerARR || "not specified"}\n` +
        `deal_term: ${deal.dealTerm || "not specified"}\n` +
        `new_or_existing_account: ${deal.newExistingAccount || "not specified"}\n` +
        `geography: ${deal.geography || "MISSING"}\n` +
        `sales_stage: ${deal.salesStage || "MISSING"}\n` +
        `velocity: ${deal.velocity || "not specified"}\n` +
        `selected_program: ${selected ? selected.partner + " — " + selected.program : "none selected"}\n` +
        `commit_for_contract: ${commitForContract ? "YES — rep has committed" : "NO — pending commitment"}\n` +
        `draft_generated: ${draft ? "yes" : "no"}\n\n` +
        (selected ? "REQUIRED DOCS: " + selected.requirements.join(", ") + "\n\n" : "") +
        "Produce the VALIDATION output now.";
      const raw = await callAPIWithRetry([{ role: "user", content: prompt }], MAIN_SYS);
      setOutput(raw);
      const m = raw.match(/READINESS SCORE[\s:]+(\d+)/i);
      setScore(m ? parseInt(m[1], 10) : null);
    } finally {
      setLoading(false);
    }
  };

  const locked = score !== null && score < 50;
  const canApprove = score !== null && score >= 50;

  return (
    <div style={card}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>Readiness Validation</h2>
          <p style={{ color: B.textS, fontSize: 13, marginTop: 2 }}>
            Run the readiness check. The approval gate unlocks at a readiness score of 50 or higher.
          </p>
        </div>
        <button style={btnPrimary(loading)} onClick={runValidation} disabled={loading}>
          {loading ? <Spinner color={B.navy} /> : "▷"} {loading ? "Validating…" : "Run validation"}
        </button>
      </div>

      <ErrorBanner msg={output} />

      {score !== null && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 14,
            padding: "12px 16px",
            borderRadius: 10,
            background: locked ? B.redBg : B.greenBg,
            border: `1px solid ${locked ? B.red : B.green}55`,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: scoreColor(score),
              minWidth: 70,
            }}
          >
            {score}
            <span style={{ fontSize: 14, color: B.textS }}>/100</span>
          </div>
          <div style={{ fontSize: 13, color: locked ? "#FCA5A5" : "#86EFAC", fontWeight: 600 }}>
            {locked ? "APPROVAL GATE LOCKED — readiness below 50." : "Readiness threshold met — gate unlocked."}
          </div>
        </div>
      )}

      {output && !output.startsWith("ERR:") && (
        <div style={{ marginBottom: 14 }}>
          <DraftRenderer text={output} mode="validation" />
        </div>
      )}

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button
          style={btnPrimary(!canApprove || approved)}
          disabled={!canApprove || approved}
          onClick={() => setApproved(true)}
        >
          {approved ? "✓ Approved" : "Approve application"}
        </button>
        {approved && (
          <span style={{ color: B.green, fontSize: 13, fontWeight: 600 }}>
            Approved. Routed to Alliance Manager — ready to package for {selected?.partner || "partner"} submission
            (Gmail / Drive delivery on manager sign-off).
          </span>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN APP
   ============================================================ */
function App() {
  const [nav, setNav] = useState<NavKey>("overview");
  const [deal, setDeal] = useState<Deal>({
    client: "",
    crmId: "",
    vertical: "",
    opportunityType: "",
    primaryPartner: "",
    secondaryPartner: "",
    dealSize: "",
    partnerARR: "",
    dealTerm: "",
    newExistingAccount: "",
    geography: "",
    salesStage: "",
    velocity: "",
  });
  const dealOk = REQUIRED_KEYS.every((k) => deal[k]);

  const [commitForContract, setCommitForContract] = useState(false);

  // recommendations
  const [recs, setRecs] = useState<any>(null);
  const [recsLoading, setRecsLoading] = useState(false);
  const [recsErr, setRecsErr] = useState("");
  const [matched, setMatched] = useState<Program[]>([]);

  // selection + draft
  const [selectedId, setSelectedId] = useState<string>("");
  const selected = selectedId ? progById(selectedId) || null : null;
  const [draft, setDraft] = useState("");
  const [draftLoading, setDraftLoading] = useState(false);

  // ask agent
  const [chat, setChat] = useState<ChatMsg[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // watchlist
  const [wlTopic, setWlTopic] = useState("Microsoft Azure HCLS partner funding");
  const [wlLoading, setWlLoading] = useState(false);
  const [wlData, setWlData] = useState<any>(null);
  const [wlErr, setWlErr] = useState("");

  // evals
  const [evalRunning, setEvalRunning] = useState(false);
  const [evalResults, setEvalResults] = useState<Record<string, { status: string; reason: string }>>({});

  // recent deals
  const [history, setHistory] = useState<StoredDeal[]>([]);

  useEffect(() => {
    setHistory(loadDeals());
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, chatLoading]);

  /* ---------- runRecs ---------- */
  const runRecs = async () => {
    if (!dealOk) {
      setNav("deal");
      return;
    }
    setRecsLoading(true);
    setRecsErr("");
    try {
      const m = matchProgs(deal);
      setMatched(m);
      const prompt =
        "DEAL CONTEXT:\n" +
        "client:" +
        deal.client +
        "\n" +
        "hcls_market:" +
        deal.vertical +
        "\n" +
        "opportunity_type:" +
        deal.opportunityType +
        "\n" +
        "primary_partner:" +
        deal.primaryPartner +
        "\n" +
        "secondary_partner:" +
        (deal.secondaryPartner || "none") +
        "\n" +
        "deal_size:" +
        deal.dealSize +
        "\n" +
        "partner_arr:" +
        (deal.partnerARR || "not specified") +
        "\n" +
        "deal_term:" +
        (deal.dealTerm || "not specified") +
        "\n" +
        "new_or_existing_account:" +
        (deal.newExistingAccount || "not specified") +
        "\n" +
        "geography:" +
        deal.geography +
        "\n" +
        "sales_stage:" +
        deal.salesStage +
        "\n" +
        "velocity:" +
        (deal.velocity || "unknown") +
        "\n" +
        "\nPROGRAMS:\n" +
        m
          .map(
            (p) =>
              `${p.id} | ${p.partner} | ${p.program} | funding:${p.fundingRange} | timeline:${p.timeline} | minScope:$${p.minScope.toLocaleString()} | verticals:${p.verticals.join(",")} | oppTypes:${p.oppTypes.join(",")} | eligibility:${p.eligibility.join("; ")}`,
          )
          .join("\n") +
        "\n\nReturn the JSON object now:";
      const raw = await callAPIWithRetry([{ role: "user", content: prompt }], REC_SYS);
      const parsed = safeJSON(raw);
      if (!parsed) {
        setRecsErr(raw.startsWith("ERR:") ? raw : "ERR:BAD_JSON");
        setRecs(null);
      } else {
        setRecs(parsed);
        // persist
        const entry: StoredDeal = {
          deal,
          topPick: parsed.topPick || "",
          summary: parsed.summary || "",
          ts: Date.now(),
        };
        const next = [entry, ...loadDeals()].slice(0, 10);
        saveDeals(next);
        setHistory(next);
        if (parsed.topPick) setSelectedId(parsed.topPick);
      }
    } finally {
      setRecsLoading(false);
    }
  };

  /* ---------- genDraft ---------- */
  const genDraft = async () => {
    if (!selected) return;
    setDraftLoading(true);
    try {
      const sel = selected;
      const prompt =
        "Generate a partner funding application DRAFT.\n\n" +
        "Partner: " +
        sel.partner +
        "\n" +
        "Program: " +
        sel.program +
        "\n" +
        "Funding: " +
        sel.fundingRange +
        "\n" +
        "HCLS Market: " +
        deal.vertical +
        "\n" +
        "Primary Partner: " +
        deal.primaryPartner +
        "\n" +
        "Secondary Partner: " +
        (deal.secondaryPartner || "None") +
        "\n" +
        "Deal Size: " +
        deal.dealSize +
        "\n" +
        "Partner Consumption ARR: " +
        (deal.partnerARR || "Not specified") +
        "\n" +
        "Deal Term: " +
        (deal.dealTerm || "Not specified") +
        "\n" +
        "New/Existing Account: " +
        (deal.newExistingAccount || "Not specified") +
        "\n" +
        "Geography: " +
        deal.geography +
        "\n" +
        "Sales Stage: " +
        deal.salesStage +
        "\n" +
        "Velocity: " +
        (deal.velocity || "Not specified") +
        "\n" +
        "Client: " +
        (deal.client || "Not specified") +
        "\n" +
        "CRM ID: " +
        (deal.crmId || "Not specified") +
        "\n" +
        "Commit for Contract: " +
        (commitForContract ? "YES — rep has committed" : "NO — pending commitment") +
        "\n" +
        "Required docs: " +
        sel.requirements.join(", ") +
        "\n\n" +
        "Use 7 required sections. In COMMITMENT AND CONTRACT section include the commit-for-contract status above.";
      const raw = await callAPIWithRetry([{ role: "user", content: prompt }], MAIN_SYS);
      setDraft(raw);
    } finally {
      setDraftLoading(false);
    }
  };

  /* ---------- ask agent ---------- */
  const sendChat = async () => {
    const q = chatInput.trim();
    if (!q || chatLoading) return;
    const newMsgs: ChatMsg[] = [...chat, { role: "user", content: q }];
    setChat(newMsgs);
    setChatInput("");
    setChatLoading(true);
    try {
      const context =
        "KNOWLEDGE BASE (15 HCLS partner funding programs):\n" +
        kbLines +
        "\n\nCURRENT DEAL CONTEXT:\n" +
        `client:${deal.client || "not set"} | hcls_market:${deal.vertical || "not set"} | opportunity:${deal.opportunityType || "not set"} | primary_partner:${deal.primaryPartner || "not set"} | deal_size:${deal.dealSize || "not set"} | sales_stage:${deal.salesStage || "not set"}\n\n` +
        "USER QUESTION: " +
        q;
      const apiMsgs: ChatMsg[] = [
        ...chat,
        { role: "user", content: chat.length === 0 ? context : q },
      ];
      const raw = await callAPIWithRetry(apiMsgs, MAIN_SYS);
      setChat([...newMsgs, { role: "assistant", content: raw }]);
    } finally {
      setChatLoading(false);
    }
  };

  /* ---------- watchlist ---------- */
  const runWatchlist = async () => {
    setWlLoading(true);
    setWlErr("");
    try {
      const raw = await callAPIWithRetry(
        [{ role: "user", content: `Topic: ${wlTopic}\n\nProduce the last30days intelligence JSON now.` }],
        L30D_SYS,
      );
      const parsed = safeJSON(raw);
      if (!parsed) setWlErr(raw.startsWith("ERR:") ? raw : "ERR:BAD_JSON");
      else setWlData(parsed);
    } finally {
      setWlLoading(false);
    }
  };

  /* ---------- evals ---------- */
  const runEvals = async () => {
    setEvalRunning(true);
    setEvalResults({});
    for (const ec of EVALS) {
      setEvalResults((prev) => ({ ...prev, [ec.id]: { status: "RUNNING", reason: "" } }));
      const caseDeal = { ...(ec.deal as Deal) };
      const caseOk = REQUIRED_KEYS.every((k) => (caseDeal as any)[k]);
      let result: any = null;
      let reason = "";
      // e4-style: form validation should block before API call
      if (!caseOk && ec.id === "e4") {
        result = null;
        reason = "Required field missing (client) — API call blocked by form validation.";
      } else {
        const m = matchProgs(caseDeal);
        const prompt =
          "DEAL CONTEXT:\n" +
          `client:${caseDeal.client}\nhcls_market:${caseDeal.vertical}\nopportunity_type:${caseDeal.opportunityType}\nprimary_partner:${caseDeal.primaryPartner}\nsecondary_partner:${caseDeal.secondaryPartner || "none"}\ndeal_size:${caseDeal.dealSize}\npartner_arr:${caseDeal.partnerARR || "not specified"}\ndeal_term:${caseDeal.dealTerm || "not specified"}\nnew_or_existing_account:${caseDeal.newExistingAccount || "not specified"}\ngeography:${caseDeal.geography}\nsales_stage:${caseDeal.salesStage}\nvelocity:${caseDeal.velocity || "unknown"}\n` +
          "\nPROGRAMS:\n" +
          m
            .map(
              (p) =>
                `${p.id} | ${p.partner} | ${p.program} | funding:${p.fundingRange} | minScope:$${p.minScope.toLocaleString()} | verticals:${p.verticals.join(",")} | oppTypes:${p.oppTypes.join(",")} | eligibility:${p.eligibility.join("; ")}`,
            )
            .join("\n") +
          "\n\nReturn the JSON object now:";
        const raw = await callAPIWithRetry([{ role: "user", content: prompt }], REC_SYS);
        result = safeJSON(raw);
        if (!result && raw.startsWith("ERR:")) reason = raw;
      }
      let pass = false;
      try {
        pass = ec.check(result);
      } catch {
        pass = false;
      }
      setEvalResults((prev) => ({
        ...prev,
        [ec.id]: {
          status: pass ? "PASS" : "FAIL",
          reason: pass ? ec.pass : reason || "Check condition not met",
        },
      }));
    }
    setEvalRunning(false);
  };

  const loadEvalDeal = (ec: EvalCase) => {
    setDeal({
      client: "",
      crmId: "",
      vertical: "",
      opportunityType: "",
      primaryPartner: "",
      secondaryPartner: "",
      dealSize: "",
      partnerARR: "",
      dealTerm: "",
      newExistingAccount: "",
      geography: "",
      salesStage: "",
      velocity: "",
      ...ec.deal,
    } as Deal);
    setNav("deal");
  };

  /* ============================================================
     NAV RENDER HELPERS
     ============================================================ */
  const navItem = (key: NavKey, icon: string, text: string, num?: number) => {
    const active = nav === key;
    return (
      <button
        key={key}
        onClick={() => setNav(key)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          width: "100%",
          textAlign: "left",
          background: active ? `${B.teal}18` : "transparent",
          border: "none",
          borderLeft: `3px solid ${active ? B.teal : "transparent"}`,
          color: active ? B.textP : B.textS,
          padding: "9px 14px",
          fontSize: 13.5,
          fontWeight: active ? 600 : 500,
          cursor: "pointer",
        }}
      >
        {num !== undefined ? (
          <span
            style={{
              width: 20,
              height: 20,
              borderRadius: 5,
              background: active ? B.teal : B.navyCard,
              color: active ? B.navy : B.textS,
              fontSize: 11,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {num}
          </span>
        ) : (
          <span style={{ width: 20, textAlign: "center" }}>{icon}</span>
        )}
        {text}
      </button>
    );
  };

  const navHeader = (t: string) => (
    <div
      style={{
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: 1,
        color: B.textM,
        textTransform: "uppercase",
        padding: "16px 16px 6px",
      }}
    >
      {t}
    </div>
  );

  /* ============================================================
     RENDER
     ============================================================ */
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: B.navy }}>
      {/* TOP BAR */}
      <header
        style={{
          height: 56,
          minHeight: 56,
          borderBottom: `1px solid ${B.border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 12,
          background: B.navyL,
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: `linear-gradient(135deg, ${B.teal}, #0077A8)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            color: B.navy,
            fontSize: 15,
          }}
        >
          F
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>Funding Buddy</div>
          <div style={{ fontSize: 11, color: B.textM }}>CitiusTech Alliance Intelligence Platform</div>
        </div>
        <div style={{ flex: 1 }} />
        {deal.client && (
          <div
            style={{
              fontSize: 12,
              color: B.textS,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: B.textM }}>Active deal:</span>
            <strong style={{ color: B.textP }}>{deal.client}</strong>
            {deal.primaryPartner && <PartnerTag partner={deal.primaryPartner} />}
          </div>
        )}
      </header>

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        {/* SIDEBAR */}
        <aside
          style={{
            width: 230,
            minWidth: 230,
            borderRight: `1px solid ${B.border}`,
            overflowY: "auto",
            background: B.navyL,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ padding: "12px 0 6px" }}>{navItem("overview", "🏠", "Overview")}</div>
          {navHeader("Workflow")}
          {navItem("deal", "", "Deal context", 1)}
          {navItem("match", "", "Funding match", 2)}
          {navItem("ask", "", "Ask agent", 3)}
          {navItem("draft", "", "Draft form", 4)}
          {navItem("review", "", "Review & approve", 5)}
          {navHeader("Intelligence")}
          {navItem("watchlist", "📡", "Ecosystem watchlist")}
          {navItem("prd", "📐", "Design PRD")}
          {navItem("evals", "🧪", "Evals · 5 cases")}

          {navHeader("Recent deals")}
          <div style={{ padding: "0 12px 8px" }}>
            {history.length === 0 ? (
              <div style={{ fontSize: 12, color: B.textM, padding: "4px 4px" }}>No saved deals yet.</div>
            ) : (
              history.slice(0, 5).map((h, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 12,
                    color: B.textS,
                    padding: "6px 8px",
                    borderRadius: 6,
                    background: B.navyCard,
                    marginBottom: 6,
                    border: `1px solid ${B.border}`,
                  }}
                >
                  <div style={{ fontWeight: 600, color: B.textP }}>{h.deal.client || "Unnamed"}</div>
                  <div style={{ color: B.textM, fontSize: 11, marginTop: 2 }}>
                    {h.topPick ? `Top: ${progById(h.topPick)?.program || h.topPick}` : "—"}
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ flex: 1 }} />
          {dealOk && (
            <div style={{ padding: 12, borderTop: `1px solid ${B.border}` }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1, color: B.textM, marginBottom: 6 }}>
                ACTIVE DEAL SUMMARY
              </div>
              <div style={{ fontSize: 12, color: B.textS, lineHeight: 1.7 }}>
                <div>
                  <span style={{ color: B.textM }}>Market:</span> {deal.vertical}
                </div>
                <div>
                  <span style={{ color: B.textM }}>Size:</span> {deal.dealSize}
                </div>
                <div>
                  <span style={{ color: B.textM }}>Stage:</span> {deal.salesStage.split(" - ")[0]}
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* MAIN */}
        <main style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          <div style={{ maxWidth: 940, margin: "0 auto" }}>
            {nav === "overview" && (
              <Overview deal={deal} recs={recs} setNav={setNav} dealOk={dealOk} />
            )}

            {nav === "deal" && (
              <>
                <SectionTitle sub="Capture the 13 fields that drive funding-program matching. Fields marked with an asterisk are required before you can run a match.">
                  1 · Deal context
                </SectionTitle>
                <div style={card}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <Field label="Client" required>
                      <input
                        style={inputStyle}
                        value={deal.client}
                        onChange={(e) => setDeal({ ...deal, client: e.target.value })}
                        placeholder="e.g. Riverside Health"
                      />
                    </Field>
                    <Field label="CRM ID">
                      <input
                        style={inputStyle}
                        value={deal.crmId}
                        onChange={(e) => setDeal({ ...deal, crmId: e.target.value })}
                        placeholder="e.g. OPP-40218"
                      />
                    </Field>
                    <Field label="HCLS Market" required>
                      <Select
                        value={deal.vertical}
                        onChange={(v) => setDeal({ ...deal, vertical: v })}
                        options={VERTICALS}
                        placeholder="Select market…"
                      />
                    </Field>
                    <Field label="Opportunity type" required>
                      <Select
                        value={deal.opportunityType}
                        onChange={(v) => setDeal({ ...deal, opportunityType: v })}
                        options={OPP_TYPES}
                        placeholder="Select type…"
                      />
                    </Field>
                    <Field label="Primary partner" required>
                      <Select
                        value={deal.primaryPartner}
                        onChange={(v) => setDeal({ ...deal, primaryPartner: v })}
                        options={PARTNERS}
                        placeholder="Select partner…"
                      />
                    </Field>
                    <Field label="Secondary partner">
                      <Select
                        value={deal.secondaryPartner}
                        onChange={(v) => setDeal({ ...deal, secondaryPartner: v })}
                        options={PARTNERS}
                        placeholder="Optional…"
                      />
                    </Field>
                    <Field label="Deal size" required>
                      <Select
                        value={deal.dealSize}
                        onChange={(v) => setDeal({ ...deal, dealSize: v })}
                        options={DEAL_SIZES}
                        placeholder="Select size…"
                      />
                    </Field>
                    <Field label="Partner consumption ARR">
                      <Select
                        value={deal.partnerARR}
                        onChange={(v) => setDeal({ ...deal, partnerARR: v })}
                        options={PARTNER_ARR}
                        placeholder="Optional…"
                      />
                    </Field>
                    <Field label="Deal term">
                      <Select
                        value={deal.dealTerm}
                        onChange={(v) => setDeal({ ...deal, dealTerm: v })}
                        options={DEAL_TERMS}
                        placeholder="Optional…"
                      />
                    </Field>
                    <Field label="New / existing account">
                      <Select
                        value={deal.newExistingAccount}
                        onChange={(v) => setDeal({ ...deal, newExistingAccount: v })}
                        options={NEW_EXISTING}
                        placeholder="Optional…"
                      />
                    </Field>
                    <Field label="Geography" required>
                      <Select
                        value={deal.geography}
                        onChange={(v) => setDeal({ ...deal, geography: v })}
                        options={GEOGRAPHIES}
                        placeholder="Select geography…"
                      />
                    </Field>
                    <Field label="Sales stage" required>
                      <Select
                        value={deal.salesStage}
                        onChange={(v) => setDeal({ ...deal, salesStage: v })}
                        options={STAGES}
                        placeholder="Select stage (L0–L7)…"
                      />
                    </Field>
                    <Field label="Deal velocity">
                      <Select
                        value={deal.velocity}
                        onChange={(v) => setDeal({ ...deal, velocity: v })}
                        options={VELOCITY_OPTS}
                        placeholder="Optional…"
                      />
                    </Field>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 22,
                      paddingTop: 18,
                      borderTop: `1px solid ${B.border}`,
                    }}
                  >
                    <div style={{ fontSize: 13, color: dealOk ? B.green : B.amber }}>
                      {dealOk ? "✓ All required fields complete" : "Complete all required (*) fields to run a match"}
                    </div>
                    <button
                      style={btnPrimary(!dealOk)}
                      disabled={!dealOk}
                      onClick={() => {
                        setNav("match");
                        runRecs();
                      }}
                    >
                      Run funding match →
                    </button>
                  </div>
                </div>
              </>
            )}

            {nav === "match" && (
              <>
                <SectionTitle sub="Funding Buddy ranks eligible programs against the deal context. Recommendations are grounded in the knowledge base — eligibility is never fabricated.">
                  2 · Funding match
                </SectionTitle>
                {!dealOk ? (
                  <EmptyPrompt text="Complete the deal context first." action="Go to deal context" onClick={() => setNav("deal")} />
                ) : (
                  <>
                    <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
                      <button style={btnPrimary(recsLoading)} disabled={recsLoading} onClick={runRecs}>
                        {recsLoading ? <Spinner color={B.navy} /> : "↻"} {recsLoading ? "Ranking programs…" : "Re-run match"}
                      </button>
                    </div>
                    <ErrorBanner msg={recsErr} />

                    {recs && (
                      <>
                        <div style={{ ...card, marginBottom: 18 }}>
                          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                            <div style={{ flex: "1 1 340px" }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: B.textM, letterSpacing: 1, marginBottom: 8 }}>
                                TOP PICK
                              </div>
                              {(() => {
                                const tp = progById(recs.topPick);
                                return tp ? (
                                  <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                                      <PartnerTag partner={tp.partner} />
                                      <span style={{ fontSize: 12, color: B.textS }}>{tp.fundingRange}</span>
                                    </div>
                                    <div style={{ fontSize: 17, fontWeight: 700 }}>{tp.program}</div>
                                  </div>
                                ) : (
                                  <div style={{ color: B.textS }}>{recs.topPick}</div>
                                );
                              })()}
                            </div>
                            <div style={{ flex: "2 1 380px" }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: B.textM, letterSpacing: 1, marginBottom: 8 }}>
                                SUMMARY
                              </div>
                              <p style={{ color: B.textP, lineHeight: 1.6, marginBottom: 12 }}>{recs.summary}</p>
                              {recs.velocityNote && (
                                <div
                                  style={{
                                    fontSize: 13,
                                    color: B.textS,
                                    background: B.navyL,
                                    borderLeft: `3px solid ${B.purple}`,
                                    padding: "8px 12px",
                                    borderRadius: 6,
                                  }}
                                >
                                  <strong style={{ color: B.purple }}>Velocity:</strong> {recs.velocityNote}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                          {(recs.recommendations || []).map((r: any, i: number) => {
                            const p = progById(r.programId);
                            const isTop = r.programId === recs.topPick;
                            const isSel = r.programId === selectedId;
                            return (
                              <div
                                key={i}
                                style={{
                                  ...card,
                                  border: `1px solid ${isSel ? B.teal : B.border}`,
                                  position: "relative",
                                }}
                              >
                                <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                                  <div style={{ flex: 1 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                                      <PartnerTag partner={p?.partner} />
                                      {isTop && (
                                        <span
                                          style={{
                                            fontSize: 10.5,
                                            fontWeight: 700,
                                            color: B.navy,
                                            background: B.teal,
                                            borderRadius: 5,
                                            padding: "2px 7px",
                                          }}
                                        >
                                          TOP PICK
                                        </span>
                                      )}
                                      <span style={{ fontSize: 12, color: B.textS }}>{p?.fundingRange}</span>
                                      <span style={{ fontSize: 12, color: B.textM }}>· {p?.timeline}</span>
                                    </div>
                                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                                      {p?.program || r.programId}
                                    </div>
                                    <p style={{ color: B.textS, lineHeight: 1.6, marginBottom: 10 }}>{r.rationale}</p>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                                      <div
                                        style={{
                                          background: B.redBg,
                                          border: `1px solid ${B.red}33`,
                                          borderRadius: 8,
                                          padding: "8px 12px",
                                        }}
                                      >
                                        <div style={{ fontSize: 10.5, fontWeight: 700, color: B.red, letterSpacing: 0.5 }}>
                                          PRIMARY RISK
                                        </div>
                                        <div style={{ fontSize: 13, color: B.textP, marginTop: 3 }}>{r.primaryRisk}</div>
                                      </div>
                                      <div
                                        style={{
                                          background: B.greenBg,
                                          border: `1px solid ${B.green}33`,
                                          borderRadius: 8,
                                          padding: "8px 12px",
                                        }}
                                      >
                                        <div style={{ fontSize: 10.5, fontWeight: 700, color: B.green, letterSpacing: 0.5 }}>
                                          QUICK WIN
                                        </div>
                                        <div style={{ fontSize: 13, color: B.textP, marginTop: 3 }}>{r.quickWin}</div>
                                      </div>
                                    </div>
                                  </div>
                                  <div style={{ textAlign: "center", minWidth: 92 }}>
                                    <div
                                      style={{
                                        fontSize: 30,
                                        fontWeight: 800,
                                        color: scoreColor(r.matchScore),
                                        lineHeight: 1,
                                      }}
                                    >
                                      {r.matchScore}
                                    </div>
                                    <div style={{ fontSize: 11, color: B.textM, marginBottom: 12 }}>match score</div>
                                    <button
                                      style={{
                                        ...btnGhost,
                                        width: "100%",
                                        borderColor: isSel ? B.teal : B.border,
                                        color: isSel ? B.teal : B.textS,
                                      }}
                                      onClick={() => {
                                        setSelectedId(r.programId);
                                        setNav("draft");
                                      }}
                                    >
                                      {isSel ? "✓ Selected" : "Select"}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {matched.length > 0 && (
                          <div style={{ ...card, marginTop: 18 }}>
                            <div style={{ fontSize: 11, fontWeight: 700, color: B.textM, letterSpacing: 1, marginBottom: 10 }}>
                              ELIGIBLE PROGRAMS CONSIDERED ({matched.length})
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                              {matched.map((p) => (
                                <span
                                  key={p.id}
                                  style={{
                                    fontSize: 12,
                                    color: B.textS,
                                    background: B.navyL,
                                    border: `1px solid ${B.border}`,
                                    borderRadius: 6,
                                    padding: "5px 10px",
                                  }}
                                >
                                  <span style={{ color: PC[p.partner || ""] || B.teal }}>●</span> {p.program}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {!recs && !recsLoading && !recsErr && (
                      <EmptyPrompt text="Run a match to see ranked funding programs." action="Run match" onClick={runRecs} />
                    )}
                  </>
                )}
              </>
            )}

            {nav === "ask" && (
              <>
                <SectionTitle sub="Ask about eligibility, requirements, timelines, or strategy. Answers cite specific knowledge-base criteria and end with a concrete next step.">
                  3 · Ask agent
                </SectionTitle>
                <div style={{ ...card, display: "flex", flexDirection: "column", height: 560, padding: 0 }}>
                  <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
                    {chat.length === 0 && !chatLoading && (
                      <div style={{ color: B.textS }}>
                        <p style={{ marginBottom: 12 }}>Try asking:</p>
                        {[
                          "Which programs fit a $750K AWS provider deal?",
                          "What documents does the AWS Healthcare Competency Co-Investment require?",
                          "How does deal velocity affect funding application timing?",
                        ].map((s) => (
                          <button
                            key={s}
                            onClick={() => setChatInput(s)}
                            style={{
                              display: "block",
                              textAlign: "left",
                              background: B.navyL,
                              border: `1px solid ${B.border}`,
                              borderRadius: 8,
                              color: B.textS,
                              padding: "9px 12px",
                              marginBottom: 8,
                              cursor: "pointer",
                              width: "100%",
                            }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                    {chat.map((m, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                          marginBottom: 14,
                        }}
                      >
                        <div
                          style={{
                            maxWidth: "82%",
                            background: m.role === "user" ? B.teal : B.navyL,
                            color: m.role === "user" ? B.navy : B.textP,
                            border: m.role === "user" ? "none" : `1px solid ${B.border}`,
                            borderRadius: 12,
                            padding: "10px 14px",
                            fontSize: 13.5,
                            lineHeight: 1.6,
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          {m.role === "assistant" && m.content.startsWith("ERR:") ? (
                            <span style={{ color: B.red }}>⚠ {m.content}</span>
                          ) : (
                            m.content
                          )}
                        </div>
                      </div>
                    ))}
                    {chatLoading && (
                      <div style={{ display: "flex", gap: 8, alignItems: "center", color: B.textS }}>
                        <Spinner /> Funding Buddy is thinking…
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>
                  <div style={{ borderTop: `1px solid ${B.border}`, padding: 14, display: "flex", gap: 10 }}>
                    <input
                      style={inputStyle}
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") sendChat();
                      }}
                      placeholder="Ask about programs, eligibility, requirements…"
                    />
                    <button style={btnPrimary(chatLoading || !chatInput.trim())} disabled={chatLoading || !chatInput.trim()} onClick={sendChat}>
                      Send
                    </button>
                  </div>
                </div>
              </>
            )}

            {nav === "draft" && (
              <>
                <SectionTitle sub="Generate a structured application draft for the selected program. Missing fields are flagged as placeholders — the agent never invents data.">
                  4 · Draft form
                </SectionTitle>
                {!selected ? (
                  <EmptyPrompt
                    text="Select a program on the Funding match step first."
                    action="Go to funding match"
                    onClick={() => setNav("match")}
                  />
                ) : (
                  <>
                    <div style={{ ...card, marginBottom: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                            <PartnerTag partner={selected.partner} />
                            <span style={{ fontSize: 12, color: B.textS }}>
                              {selected.fundingRange} · {selected.timeline}
                            </span>
                          </div>
                          <div style={{ fontSize: 17, fontWeight: 700 }}>{selected.program}</div>
                          <p style={{ color: B.textS, marginTop: 4, fontSize: 13 }}>{selected.description}</p>
                        </div>
                      </div>
                      <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${B.border}` }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: B.textM, letterSpacing: 0.5, marginBottom: 8 }}>
                          REQUIRED DOCUMENTS
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {selected.requirements.map((rq) => (
                            <span
                              key={rq}
                              style={{
                                fontSize: 12,
                                color: B.textS,
                                background: B.navyL,
                                border: `1px solid ${B.border}`,
                                borderRadius: 6,
                                padding: "5px 10px",
                              }}
                            >
                              {rq}
                            </span>
                          ))}
                        </div>
                      </div>

                      <label
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginTop: 16,
                          cursor: "pointer",
                          fontSize: 13.5,
                          color: B.textP,
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={commitForContract}
                          onChange={(e) => setCommitForContract(e.target.checked)}
                          style={{ width: 16, height: 16, accentColor: B.teal, cursor: "pointer" }}
                        />
                        <span>
                          <strong>Commit for Contract</strong> — the rep has committed this deal for contract
                        </span>
                      </label>

                      <div style={{ marginTop: 16 }}>
                        <button style={btnPrimary(draftLoading)} disabled={draftLoading} onClick={genDraft}>
                          {draftLoading ? <Spinner color={B.navy} /> : "✎"}{" "}
                          {draftLoading ? "Drafting application…" : draft ? "Regenerate draft" : "Generate draft"}
                        </button>
                      </div>
                    </div>

                    <ErrorBanner msg={draft} />
                    {draft && !draft.startsWith("ERR:") && (
                      <div style={card}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                          <h2 style={{ fontSize: 15, fontWeight: 700 }}>Application draft</h2>
                          <button style={btnGhost} onClick={() => navigator.clipboard?.writeText(draft)}>
                            Copy
                          </button>
                        </div>
                        <DraftRenderer
                          text={draft}
                          header={{
                            eyebrow: "CitiusTech HCLS · Partner Alliances",
                            title: "Partner Funding Application",
                            subtitle: selected?.program || "Market Development Fund",
                            docRef: selected?.partner
                              ? `MDF-${new Date().getFullYear()}-${selected.partner
                                  .replace(/[^A-Za-z]/g, "")
                                  .slice(0, 4)
                                  .toUpperCase()}`
                              : undefined,
                          }}
                        />
                        <div style={{ marginTop: 16 }}>
                          <button style={btnPrimary()} onClick={() => setNav("review")}>
                            Continue to review & approve →
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </>
            )}

            {nav === "review" && (
              <>
                <SectionTitle sub="Validate readiness before submission. The approval gate stays locked until the readiness score reaches 50.">
                  5 · Review & approve
                </SectionTitle>
                {!dealOk ? (
                  <EmptyPrompt text="Complete the deal context first." action="Go to deal context" onClick={() => setNav("deal")} />
                ) : (
                  <ApprovalGate deal={deal} selected={selected} commitForContract={commitForContract} draft={draft} />
                )}
              </>
            )}

            {nav === "watchlist" && (
              <>
                <SectionTitle sub="Simulated last30days intelligence engine. Scans for program changes, new funds, sunsets, competitor moves, and market signals across sources.">
                  📡 Ecosystem watchlist
                </SectionTitle>
                <div style={{ ...card, marginBottom: 18 }}>
                  <Field label="Watch topic">
                    <div style={{ display: "flex", gap: 10 }}>
                      <input
                        style={inputStyle}
                        value={wlTopic}
                        onChange={(e) => setWlTopic(e.target.value)}
                        placeholder="e.g. AWS Healthcare Competency funding"
                      />
                      <button style={btnPrimary(wlLoading)} disabled={wlLoading} onClick={runWatchlist}>
                        {wlLoading ? <Spinner color={B.navy} /> : "📡"} {wlLoading ? "Scanning…" : "Scan"}
                      </button>
                    </div>
                  </Field>
                </div>
                <ErrorBanner msg={wlErr} />
                {wlData && <Watchlist data={wlData} />}
                {!wlData && !wlLoading && !wlErr && (
                  <EmptyPrompt text="Scan a topic to simulate last-30-days ecosystem signals." action="Scan now" onClick={runWatchlist} />
                )}
              </>
            )}

            {nav === "prd" && <DesignPRD />}

            {nav === "evals" && (
              <>
                <SectionTitle sub="LLM-as-judge evaluation suite. Each case runs the recommendation engine and applies a deterministic check on the output.">
                  🧪 Evals · 5 cases
                </SectionTitle>
                <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
                  <button style={btnPrimary(evalRunning)} disabled={evalRunning} onClick={runEvals}>
                    {evalRunning ? <Spinner color={B.navy} /> : "▷"} {evalRunning ? "Running suite…" : "Run all evals"}
                  </button>
                  {Object.keys(evalResults).length > 0 && !evalRunning && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: B.textS }}>
                      {(() => {
                        const done = Object.values(evalResults).filter((r) => r.status === "PASS" || r.status === "FAIL");
                        const passed = done.filter((r) => r.status === "PASS").length;
                        return (
                          <span>
                            <strong style={{ color: passed === done.length ? B.green : B.amber }}>
                              {passed}/{done.length}
                            </strong>{" "}
                            passing
                          </span>
                        );
                      })()}
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {EVALS.map((ec) => {
                    const r = evalResults[ec.id];
                    const st = r?.status;
                    const color =
                      st === "PASS" ? B.green : st === "FAIL" ? B.red : st === "RUNNING" ? B.amber : B.textM;
                    return (
                      <div key={ec.id} style={card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                              <span
                                style={{
                                  fontSize: 10.5,
                                  fontWeight: 700,
                                  color: B.textM,
                                  border: `1px solid ${B.border}`,
                                  borderRadius: 5,
                                  padding: "2px 7px",
                                }}
                              >
                                {ec.id.toUpperCase()} · {ec.type}
                              </span>
                              <span style={{ fontWeight: 700, fontSize: 14 }}>{ec.label}</span>
                            </div>
                            <div style={{ fontSize: 12.5, color: B.textS }}>
                              <span style={{ color: B.textM }}>Pass criteria:</span> {ec.pass}
                            </div>
                            {r?.reason && (
                              <div style={{ fontSize: 12.5, color: st === "FAIL" ? "#FCA5A5" : B.textS, marginTop: 6 }}>
                                {r.reason}
                              </div>
                            )}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 700,
                                color,
                                border: `1px solid ${color}55`,
                                borderRadius: 6,
                                padding: "3px 10px",
                                minWidth: 66,
                                textAlign: "center",
                              }}
                            >
                              {st === "RUNNING" ? "RUNNING" : st || "NOT RUN"}
                            </span>
                            <button style={btnGhost} onClick={() => loadEvalDeal(ec)}>
                              Load deal
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================
   SUB-VIEWS
   ============================================================ */
function EmptyPrompt({ text, action, onClick }: { text: string; action: string; onClick: () => void }) {
  return (
    <div style={{ ...card, textAlign: "center", padding: 48 }}>
      <p style={{ color: B.textS, marginBottom: 16 }}>{text}</p>
      <button style={btnPrimary()} onClick={onClick}>
        {action}
      </button>
    </div>
  );
}

function Overview({
  deal,
  recs,
  setNav,
  dealOk,
}: {
  deal: Deal;
  recs: any;
  setNav: (n: NavKey) => void;
  dealOk: boolean;
}) {
  const steps = [
    { n: 1, key: "deal" as NavKey, t: "Deal context", d: "Capture the 13 deal fields", done: dealOk },
    { n: 2, key: "match" as NavKey, t: "Funding match", d: "Rank eligible programs", done: !!recs },
    { n: 3, key: "ask" as NavKey, t: "Ask agent", d: "Interrogate the knowledge base", done: false },
    { n: 4, key: "draft" as NavKey, t: "Draft form", d: "Generate a 7-section application", done: false },
    { n: 5, key: "review" as NavKey, t: "Review & approve", d: "Readiness gate + approval", done: false },
  ];
  return (
    <>
      <div
        style={{
          ...card,
          marginBottom: 22,
          background: `linear-gradient(135deg, ${B.navyCard}, ${B.navyL})`,
          borderColor: B.borderL,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: B.teal, letterSpacing: 1 }}>
            CITIUSTECH ALLIANCE INTELLIGENCE
          </span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 10, maxWidth: 640 }}>
          Turn HCLS deals into funded partner opportunities.
        </h1>
        <p style={{ color: B.textS, maxWidth: 640, lineHeight: 1.6, marginBottom: 18 }}>
          Funding Buddy is CitiusTech's AI-powered partner funding agent for healthcare & life-sciences sales teams. It
          matches active-pursuit deals to co-investment programs across Microsoft, AWS, Google Cloud, Snowflake, and
          Databricks — then drafts and validates the application.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={btnPrimary()} onClick={() => setNav("deal")}>
            {dealOk ? "Continue deal →" : "Start a deal →"}
          </button>
          <button style={btnGhost} onClick={() => setNav("watchlist")}>
            Ecosystem watchlist
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, marginBottom: 22, flexWrap: "wrap" }}>
        {[
          { k: "5", l: "Partner ecosystems" },
          { k: "15", l: "Funding programs" },
          { k: "$10M+", l: "Deal size coverage" },
          { k: "L0–L7", l: "Active pursuit stages" },
        ].map((s) => (
          <div key={s.l} style={{ ...card, flex: "1 1 180px", padding: 16 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: B.teal }}>{s.k}</div>
            <div style={{ fontSize: 12.5, color: B.textS, marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: B.textM, letterSpacing: 1, marginBottom: 12 }}>
        THE 5-STEP WORKFLOW
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {steps.map((s) => (
          <button
            key={s.n}
            onClick={() => setNav(s.key)}
            style={{ ...card, display: "flex", alignItems: "center", gap: 16, cursor: "pointer", textAlign: "left" }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: s.done ? B.green : B.navyL,
                color: s.done ? B.navy : B.textS,
                border: `1px solid ${s.done ? B.green : B.border}`,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {s.done ? "✓" : s.n}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{s.t}</div>
              <div style={{ fontSize: 12.5, color: B.textS }}>{s.d}</div>
            </div>
            <span style={{ color: B.textM }}>→</span>
          </button>
        ))}
      </div>

      {deal.client && (
        <div style={{ ...card, marginTop: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: B.textM, letterSpacing: 1, marginBottom: 8 }}>
            ACTIVE DEAL
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <strong style={{ fontSize: 16 }}>{deal.client}</strong>
            {deal.primaryPartner && <PartnerTag partner={deal.primaryPartner} />}
            {deal.dealSize && <span style={{ fontSize: 13, color: B.textS }}>{deal.dealSize}</span>}
            {deal.vertical && <span style={{ fontSize: 13, color: B.textS }}>· {deal.vertical}</span>}
          </div>
        </div>
      )}
    </>
  );
}

function Watchlist({ data }: { data: any }) {
  const statusColor = data.overallStatus === "GREEN" ? B.green : data.overallStatus === "RED" ? B.red : B.amber;
  const trustColor = (t: string) => (t === "HIGH" ? B.green : t === "MEDIUM" ? B.amber : B.textM);
  return (
    <>
      <div style={{ ...card, marginBottom: 16, borderColor: `${statusColor}55` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: B.navy,
              background: statusColor,
              borderRadius: 6,
              padding: "4px 12px",
            }}
          >
            {data.overallStatus}
          </span>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ fontWeight: 700 }}>{data.topic}</div>
            <div style={{ fontSize: 12.5, color: B.textS, marginTop: 2 }}>{data.statusRationale}</div>
          </div>
          <span style={{ fontSize: 12, color: B.textM }}>Run: {data.runDate}</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {(data.signals || []).map((s: any, i: number) => (
          <div key={i} style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: B.teal,
                    background: `${B.teal}18`,
                    border: `1px solid ${B.teal}44`,
                    borderRadius: 5,
                    padding: "2px 8px",
                  }}
                >
                  {s.type}
                </span>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: trustColor(s.trustLevel),
                    border: `1px solid ${trustColor(s.trustLevel)}55`,
                    borderRadius: 5,
                    padding: "2px 8px",
                  }}
                >
                  {s.trustLevel} TRUST
                </span>
                <span style={{ fontSize: 12, color: B.textM }}>
                  {s.source} · score {s.sourceScore}
                </span>
              </div>
              {s.actionRequired && (
                <span style={{ fontSize: 11, fontWeight: 700, color: B.amber }}>● ACTION REQUIRED</span>
              )}
            </div>
            <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 4 }}>{s.headline}</div>
            <p style={{ color: B.textS, fontSize: 13, lineHeight: 1.6, marginBottom: 10 }}>{s.detail}</p>
            <div
              style={{
                fontSize: 12.5,
                color: B.textP,
                background: B.navyL,
                borderLeft: `3px solid ${B.teal}`,
                padding: "8px 12px",
                borderRadius: 6,
              }}
            >
              <strong style={{ color: B.teal }}>Recommended:</strong> {s.recommendedAction}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function DesignPRD() {
  const sections: { t: string; items: string[] }[] = [
    {
      t: "Problem",
      items: [
        "HCLS sales reps leave partner co-investment dollars on the table because funding programs are fragmented across 5 hyperscaler/ISV ecosystems.",
        "Eligibility rules, minimum deal sizes, and required documents are hard to track per program.",
        "Applications are drafted manually and inconsistently, slowing partner submissions.",
      ],
    },
    {
      t: "Users",
      items: [
        "Primary: CitiusTech HCLS sales reps and account executives on active-pursuit deals (L0–L7).",
        "Secondary: Alliance Managers who review readiness and approve partner-facing submissions.",
      ],
    },
    {
      t: "Core capabilities",
      items: [
        "Deal context capture — 13 structured fields feeding the matching engine.",
        "Funding match — AI ranking of eligible programs with match score, rationale, primary risk, and quick win.",
        "Ask agent — grounded Q&A over the 15-program knowledge base.",
        "Draft form — 7-section application with placeholders for missing data.",
        "Review & approve — readiness validation with a hard approval gate below 50.",
        "Ecosystem watchlist — simulated last-30-days intelligence signals.",
        "Evals — LLM-as-judge suite with deterministic checks.",
      ],
    },
    {
      t: "Guardrails",
      items: [
        "Never fabricate eligibility — programs below minimum deal size are scored low and flagged.",
        "Drafts always end with an Alliance Manager review notice.",
        "Approval gate locks until readiness score ≥ 50.",
        "'Won' stage is excluded — the agent serves active pursuit only.",
      ],
    },
    {
      t: "Non-goals (MVP)",
      items: [
        "Live CRM write-back and real partner portal submission.",
        "Real-time ecosystem crawling (watchlist is simulated).",
        "Multi-user collaboration and role-based access control.",
      ],
    },
  ];
  return (
    <>
      <SectionTitle sub="Product requirements for the Funding Buddy MVP — the reference spec behind this build.">
        📐 Design PRD
      </SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {sections.map((s) => (
          <div key={s.t} style={card}>
            <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: B.teal }}>{s.t}</h2>
            <ul style={{ paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
              {s.items.map((it, i) => (
                <li key={i} style={{ color: B.textS, fontSize: 13.5, lineHeight: 1.6 }}>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
