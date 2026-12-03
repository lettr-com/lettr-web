// Pricing numbers for the /pricing page. Transactional tiers match the Stripe plans
// the site already advertised; marketing tiers are the lettr_marketing Stripe tiers.

export type Mode = "transactional" | "marketing";
export type PlanKey = "free" | "pro" | "business" | "enterprise";

// ---- Transactional ----

/** Slider stops, in order. `volume` is the headline number shown above the slider. */
export const transactionalSteps = [
  { label: "3k", volume: "3,000", plan: "free" as PlanKey, name: "Free", price: "$0" },
  { label: "50k", volume: "50,000", plan: "pro" as PlanKey, name: "Pro", price: "$15" },
  { label: "100k", volume: "100,000", plan: "pro" as PlanKey, name: "Pro", price: "$30" },
  {
    label: "200k",
    volume: "200,000",
    plan: "business" as PlanKey,
    name: "Business",
    price: "$110",
  },
  {
    label: "500k",
    volume: "500,000",
    plan: "business" as PlanKey,
    name: "Business",
    price: "$250",
  },
  {
    label: "1M",
    volume: "1,000,000",
    plan: "business" as PlanKey,
    name: "Business",
    price: "$450",
  },
  {
    label: "2M+",
    volume: "2,000,000+",
    plan: "enterprise" as PlanKey,
    name: "Enterprise",
    price: "Custom",
  },
];

export interface PlanZone {
  label: string;
  plan: PlanKey;
  /** Index into `transactionalSteps` the label sits over; `left` and `right` zones pin to the track ends instead. */
  step: number;
  align: "left" | "center" | "right";
}

/** Plan names above the transactional slider, each over the first stop of its plan. */
export const transactionalZones: PlanZone[] = [
  { label: "Free", plan: "free", step: 0, align: "left" },
  { label: "Pro", plan: "pro", step: 1, align: "center" },
  { label: "Business", plan: "business", step: 3, align: "center" },
  { label: "Enterprise", plan: "enterprise", step: transactionalSteps.length - 1, align: "right" },
];

export interface PlanFeature {
  text: string;
  excluded?: boolean;
}

export interface Plan {
  key: Exclude<PlanKey, "enterprise">;
  name: string;
  price: string;
  blurb: string;
  features: PlanFeature[];
  cta: string;
}

export function transactionalPlans(step: number): Plan[] {
  const pro =
    step <= 1
      ? { price: "$15", blurb: "50K emails · $0.80 / 1,000 extra" }
      : { price: "$30", blurb: "100K emails · $0.80 / 1,000 extra" };
  const business =
    step <= 3
      ? { price: "$110", blurb: "200K emails · $0.80 / 1,000 extra" }
      : step === 4
        ? { price: "$250", blurb: "500K emails · $0.80 / 1,000 extra" }
        : { price: "$450", blurb: "1M emails · $0.80 / 1,000 extra" };
  return [
    {
      key: "free",
      name: "Free",
      price: "$0",
      blurb: "3,000 emails/month · 100/day",
      features: [
        { text: "3,000 emails per month" },
        { text: "100 emails per day" },
        { text: "1 sending domain" },
        { text: "Email API & SMTP" },
        { text: "Basic analytics" },
        { text: "10-day data retention" },
      ],
      cta: "Start for free",
    },
    {
      key: "pro",
      name: "Pro",
      ...pro,
      features: [
        { text: "Up to 10 sending domains" },
        { text: "1 inbound route" },
        { text: "Up to 10 webhook endpoints" },
        { text: "No daily sending limit" },
        { text: "Advanced analytics" },
        { text: "10-day data retention" },
        { text: "No dedicated IPs", excluded: true },
      ],
      cta: "Get started",
    },
    {
      key: "business",
      name: "Business",
      ...business,
      features: [
        { text: "Unlimited sending domains" },
        { text: "10 inbound routes" },
        { text: "Unlimited webhook endpoints" },
        { text: "Everything in Pro" },
        { text: "10-day data retention" },
        { text: "Dedicated IPs (add-on)" },
        { text: "Priority support" },
        { text: "Dedicated account manager" },
        { text: "Deliverability consultation" },
      ],
      cta: "Get started",
    },
  ];
}

/**
 * The volumes a paid plan covers across the slider, e.g. "50K–100K emails", so the
 * comparison table states the same range the plan cards move through.
 */
export function planVolumes(plan: PlanKey): string {
  const labels = transactionalSteps
    .filter((step) => step.plan === plan)
    .map((step) => step.label.toUpperCase());
  return labels.length > 1 ? `${labels[0]}–${labels.at(-1)} emails` : `${labels[0]} emails`;
}

export type CellValue = string | boolean;

export const comparisonRows: {
  feature: string;
  values: [CellValue, CellValue, CellValue, CellValue];
}[] = [
  {
    feature: "Monthly emails",
    values: ["3,000", planVolumes("pro"), planVolumes("business"), "Unlimited"],
  },
  { feature: "Daily limit", values: ["100 / day", "No limit", "No limit", "No limit"] },
  { feature: "Sending domains", values: ["1 domain", "10 domains", "Unlimited", "Unlimited"] },
  { feature: "Inbound routes", values: [false, "1", "10", "Unlimited"] },
  { feature: "Webhook endpoints", values: ["1", "10", "Unlimited", "Unlimited"] },
  { feature: "Email API & SMTP", values: [true, true, true, true] },
  { feature: "Analytics", values: ["Basic", "Advanced", "Advanced", "Advanced"] },
  { feature: "Data retention", values: ["10 days", "10 days", "10 days", "10 days"] },
  { feature: "Team members", values: [true, true, true, true] },
  { feature: "Dedicated IPs", values: [false, false, "Add-on", true] },
  { feature: "Priority support", values: [false, false, true, true] },
  { feature: "SLA guarantee", values: [false, false, false, true] },
];

// ---- Marketing ----

/** Slider questions on /pricing; each tab's card reserves room for both so switching tabs keeps its height. */
export const transactionalQuestion = "How many emails do you send per month?";
export const marketingQuestion = "How many contacts do you have?";

export const marketingSteps = [
  { label: "500", volume: "500", price: "$0", contacts: "500 contacts" },
  { label: "2k", volume: "2,000", price: "$10", contacts: "2,000 contacts" },
  { label: "5k", volume: "5,000", price: "$30", contacts: "5,000 contacts" },
  { label: "10k", volume: "10,000", price: "$50", contacts: "10,000 contacts" },
  { label: "15k", volume: "15,000", price: "$75", contacts: "15,000 contacts" },
  { label: "20k", volume: "20,000", price: "$100", contacts: "20,000 contacts" },
  { label: "30k", volume: "30,000", price: "$140", contacts: "30,000 contacts" },
  { label: "40k+", volume: "40,000+", price: "$180", contacts: "40,000 contacts" },
];

export const marketingFeatures = [
  "Unlimited campaigns",
  "Drag-and-drop editor",
  "Lists & segments",
  "Advanced analytics",
];

// ---- What each plan includes (/pricing/) ----

type CompareRow = (typeof comparisonRows)[number];

export interface ComparisonGroup {
  id: "emails" | "campaigns" | "team";
  title: string;
  /** How the group is billed, under its title. */
  note?: string;
  rows: CompareRow[];
}

const teamFeatures = ["Team members", "Dedicated IPs", "Priority support", "SLA guarantee"];
const row = (feature: string): CompareRow => {
  const found = comparisonRows.find((r) => r.feature === feature);
  if (!found) throw new Error(`No comparison row for ${feature}`);
  return found;
};

/**
 * The /pricing/ plan table: every account gets transactional email and marketing campaigns from
 * the free tier up, so the table lists both, then the team and support features, by tier.
 */
export const comparisonGroups: ComparisonGroup[] = [
  {
    id: "emails",
    title: "Transactional",
    note: "Priced per email",
    rows: comparisonRows.filter((r) => !teamFeatures.includes(r.feature)),
  },
  {
    id: "campaigns",
    title: "Marketing",
    note: "Priced per contact",
    rows: [
      { feature: "Marketing contacts", values: ["500", "Up to 40,000", "Up to 40,000", "40,000+"] },
      { feature: "Campaigns", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited"] },
      { feature: "Drag-and-drop editor", values: [true, true, true, true] },
      { feature: "Lists & segments", values: [true, true, true, true] },
      { feature: "Analytics", values: ["Advanced", "Advanced", "Advanced", "Advanced"] },
    ],
  },
  {
    id: "team",
    title: "Team and support",
    rows: [
      row("Team members"),
      row("Dedicated IPs"),
      row("Priority support"),
      { feature: "Dedicated account manager", values: [false, false, true, true] },
      { feature: "Deliverability consultation", values: [false, false, true, true] },
      { feature: "SSO / SAML", values: [false, false, false, true] },
      row("SLA guarantee"),
    ],
  },
];
