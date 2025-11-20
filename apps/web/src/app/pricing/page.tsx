import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

/* ----------------------------- Page Metadata ----------------------------- */
export const metadata: Metadata = {
  title: "Pricing • Drive App",
  description:
    "Simple, transparent pricing for image & file hosting. Pick a plan that fits you.",
};

/* ----------------------------- UI Primitives ----------------------------- */
function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 flex-none"
      {...props}
    >
      <path
        d="M16.667 5 8.125 13.542 3.333 8.75"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Plan = {
  name: string;
  price: string; // price shown (e.g., $7.99)
  per: string; // per month / one-time
  billed?: string; // billed text
  ribbon?: string; // e.g., "Save 38%"
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
};

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={[
        "relative rounded-2xl border p-6 sm:p-7",
        "bg-neutral-900/70",
        plan.highlighted
          ? "border-orange-500/50 shadow-[0_8px_30px_rgba(0,0,0,.35)]"
          : "border-neutral-800 shadow-[0_8px_30px_rgba(0,0,0,.25)]",
      ].join(" ")}
    >
      {/* glow line across the top edge */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

      {/* ribbon */}
      {plan.ribbon ? (
        <div className="absolute right-3 top-3 rounded-full bg-orange-500/20 px-2.5 py-1 text-[11px] font-medium text-orange-300 ring-1 ring-inset ring-orange-500/30">
          {plan.ribbon}
        </div>
      ) : null}

      <h3 className="text-lg font-semibold text-white">{plan.name}</h3>

      <div className="mt-3 flex items-end gap-2">
        <span className="text-3xl font-semibold text-white">{plan.price}</span>
        <span className="pb-1 text-sm text-gray-400">{plan.per}</span>
      </div>
      {plan.billed ? (
        <p className="mt-1 text-xs text-gray-500">{plan.billed}</p>
      ) : null}

      <ul className="mt-5 space-y-2.5">
        {plan.features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
            <span className="mt-0.5 text-orange-400">
              <CheckIcon />
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.ctaHref}
        className={[
          "mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition",
          plan.highlighted
            ? "bg-orange-500 text-white hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-orange-400/60"
            : "bg-neutral-800 text-gray-200 ring-1 ring-inset ring-neutral-700 hover:bg-neutral-750/50 hover:ring-neutral-600 focus-visible:ring-2 focus-visible:ring-orange-400/40",
        ].join(" ")}
      >
        {plan.ctaLabel}
      </a>
    </div>
  );
}

/* --------------------------------- Page ---------------------------------- */
export default function PricingPage() {
  const plans: Plan[] = [
    {
      name: "Free",
      price: "$0",
      per: "/month",
      billed: "No credit card required",
      ctaLabel: "Get started",
      ctaHref: "/",
      features: [
        "Direct links (limited)",
        "Basic sharing & link expiry",
        "32 MB max per file",
        "Public uploads",
        "Community support",
      ],
    },
    {
      name: "Annual Pro",
      price: "$7.99",
      per: "/month",
      billed: "Billed $95.88 / year • Save 38%",
      ribbon: "Most Popular",
      highlighted: true,
      ctaLabel: "Upgrade yearly",
      ctaHref: "/upgrade?plan=annual",
      features: [
        "No ads • Priority processing",
        "Direct linking everywhere",
        "Replace image / keep URL",
        "64 MB max per file",
        "Private albums & share controls",
        "Email support",
      ],
    },
    {
      name: "Monthly Pro",
      price: "$12.99",
      per: "/month",
      billed: "Billed monthly",
      ctaLabel: "Upgrade monthly",
      ctaHref: "/upgrade?plan=monthly",
      features: [
        "No ads • Priority processing",
        "Direct linking everywhere",
        "Replace image / keep URL",
        "64 MB max per file",
        "Private albums & share controls",
        "Email support",
      ],
    },
    {
      name: "3-Year Pro",
      price: "$3.99",
      per: "/month",
      billed: "Billed $143.64 every 3 years • Best value",
      ribbon: "Best Value",
      ctaLabel: "Upgrade 3-year",
      ctaHref: "/upgrade?plan=triennial",
      features: [
        "Everything in Pro",
        "Highest discount locked in",
        "Priority support",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <section className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,.25)]">
          <div className="flex flex-col items-start">
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              Pricing
            </h1>
            <div className="mt-2 h-1 w-28 rounded-full bg-gradient-to-r from-orange-500 to-transparent" />
          </div>

          <p className="mt-3 max-w-2xl text-sm text-gray-400">
            Simple, transparent plans. Upgrade any time. Cancel whenever you
            like. All plans include secure hosting and fast global delivery.
          </p>

          {/* Cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) => (
              <PlanCard key={p.name} plan={p} />
            ))}
          </div>

          {/* Small print */}
          <p className="mt-8 text-xs text-gray-500">
            Prices in USD. Taxes may apply. File size limits may vary based on
            network or abuse protections. Need a custom plan?{" "}
            <a
              className="text-orange-400 hover:text-orange-300"
              href="/contact"
            >
              Contact us
            </a>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
