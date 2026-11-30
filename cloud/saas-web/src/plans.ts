// Plans and their yearly prices. Matched to Petpooja's plans (Base, Growth, Scale on petpooja.com/pricing, Nov 2026)
// at half their price (2026-11-29). Prices are per outlet, per year, before GST.

/** Petpooja's yearly price for the matching plan (₹, before tax): what ours are set from. */
export const REFERENCE_PRICES = { base: 12_000, growth: 20_000, scale: 30_000 } as const;
/** Our prices are this much below the reference: half. */
export const DISCOUNT = 0.5;

export type PlanCode = keyof typeof REFERENCE_PRICES;

export interface Plan {
  code: PlanCode;
  name: string;
  about: string;
  /** ₹ per outlet per year, before GST. */
  price: number;
  /** Features, after the line "Everything in <previous plan>". */
  features: string[];
  popular?: boolean;
}

/**
 * The Free plan (2026-11-29, modelled on Zoho POS's Free): one billing PC per product, for businesses billing up to
 * ₹12 lakh a year (PosiNext Cloud counts the synced bills of the last 365 days: hub/src/licences.ts freeSales). Every
 * account asks for it in the app after the 30-day trial (Request free licence, approved by us, since 2026-11-30); the cloud renews its key by itself while the account is under the limit.
 * The captain app, kitchen display, more kitchen stations, Table QR, WhatsApp bills, purchases, recipes and a second
 * owner are paid: the apps refuse them on a Free key.
 */
export const FREE_SALES_LIMIT_PAISE = 12_00_000_00;
export const FREE_PLAN = {
  name: "Free",
  about: "One billing PC, for businesses billing up to ₹12 lakh a year.",
  features: [
    "Fine Dine (DinePOS) or QSR (quickPOS), or both",
    "Billing with GST, KOT and UPI, works offline",
    "Tables and floor plan (Fine Dine)",
    "Website and app orders, Swiggy and Zomato",
    "Menu, stock, reports and backups",
    "No limit on bills or menu items",
    "One owner, any number of staff",
    "Help centre and email support",
  ],
} as const;

/** Half the reference price, rounded to the rupee. */
export const priceFrom = (reference: number) => Math.round(reference * (1 - DISCOUNT));

export const PLANS: Plan[] = [
  {
    // like Petpooja's Base: billing, stock, purchases, aggregators, unlimited users and terminals, online training
    code: "base", name: "Base", about: "Everything to run one restaurant, on as many PCs as you need.", price: priceFrom(REFERENCE_PRICES.base),
    features: [
      "Unlimited billing PCs and owners",
      "No limit on yearly sales",
      "Purchases and recipe-based stock",
      "More kitchen stations",
      "Bills on WhatsApp",
      "Online installation and training",
      "Support by ticket and email",
    ],
  },
  {
    // like Petpooja's Growth (Operations Manager): captain app, scan & QR order, waiter calling, kitchen display, 1 visit
    code: "growth", name: "Growth", about: "For busier floors and kitchens.", price: priceFrom(REFERENCE_PRICES.growth), popular: true,
    features: [
      "Captain app for waiters",
      "Kitchen display (KDS)",
      "Table QR ordering and waiter calling",
      "Installation and training: 1 visit",
    ],
  },
  {
    // like Petpooja's Scale: 2 visits
    code: "scale", name: "Scale", about: "For high-volume outlets that want us on site.", price: priceFrom(REFERENCE_PRICES.scale),
    features: [
      "Installation and training: 2 visits",
      "Priority support",
    ],
  },
];

/** "₹10,800" */
export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
