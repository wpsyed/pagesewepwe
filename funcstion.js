import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  Store,
  Search,
  Gauge,
  Cloud,
  Shield,
 Workflow,
  Boxes,
  MousePointerClick,
  Sparkles,
  FileSearch,
  Link as LinkIcon,
  Rocket,
  Settings,
  Wand2,
  LayoutGrid,
  Globe,
  PenTool,
  Server,
  BadgeCheck,
} from "lucide-react";

const serviceClusters = [
  {
    title: "Upwork Google Ads Expert Services",
    icon: LineChart,
  Layers,
    points: [
      "Google Ads account setup and restructure",
      "Search, Shopping, Display, PMax strategy",
      "Budget control and ROAS-focused scaling",
      "Low-quality traffic cleanup and waste reduction",
      "Ad strength, intent mapping, and landing alignment",
      "Account diagnostics before scaling spend",
    ],
  },
  {
    title: "Google Merchant Center Recovery",
    icon: Shield,
    points: [
      "Misrepresentation issue diagnosis",
      "Product disapproval analysis",
      "Feed mismatch and policy cleanup",
      "Store trust signal improvement",
      "Checkout, shipping, refund, and contact page review",
      "Re-submission and recovery planning",
    ],
  },
  {
    title: "Tracking, GA4, GTM & Attribution",
    icon: MousePointerClick,
    points: [
      "GA4 event mapping",
      "Google Tag Manager deployment",
      "Conversion tracking repair",
      "Enhanced ecommerce validation",
      "Attribution gap detection",
      "Funnel event consistency checks",
    ],
  },
  {
    title: "Shopify Development by Muhammad Awais",
    icon: Store,
    points: [
      "Shopify 2.0 builds and upgrades",
      "Liquid customization from A to Z",
      "Theme edits, sections, snippets, and templates",
      "App integration and front-end fixes",
      "Figma to Shopify implementation",
      "Conversion-focused store polish",
    ],
  },
  {
    title: "Store Speed & Technical Optimization",
    icon: Gauge,
    points: [
      "Core Web Vitals improvement",
      "Script bloat reduction",
      "Theme performance cleanup",
      "Render path and asset optimization",
      "Image delivery and lazy-loading strategy",
      "Speed impact review by template type",
    ],
  },
  {
    title: "Semantic SEO & NLP Content Structuring",
    icon: Sparkles,
    points: [
      "Entity-based page architecture",
      "Intent-driven topic sections",
      "Service page semantic layering",
      "NLP-aware headings and coverage maps",
      "Commercial + informational page blending",
      "Structured internal relevance building",
    ],
  },
  {
    title: "WordPress, Migration & Cleanup",
    icon: Workflow,
    points: [
      "Website migration planning",
      "WordPress optimization",
      "Theme and plugin cleanup",
      "Performance-led rebuild guidance",
      "URL and structure preservation",
      "Tracking continuity during migrations",
    ],
  },
  {
    title: "Google Business Profile & Local Growth",
    icon: Globe,
    points: [
      "Google Business Profile setup guidance",
      "Category and listing refinement",
      "Local landing structure ideas",
      "Map visibility support",
      "Relevance and trust signal improvement",
      "Local intent content planning",
    ],
  },
  {
    title: "Google Cloud & Technical Support",
    icon: Cloud,
    points: [
      "Basic Google Cloud management support",
      "Hosting environment coordination",
      "Deployment-related troubleshooting",
      "DNS and technical linkage review",
      "Domain routing support",
      "Cross-platform implementation alignment",
    ],
  },
];

const proofCards = [
  {
    eyebrow: "Syed Saadullah",
    headline: "Google Merchant Center Suspension & Google Shopping Ads Expert",
    body:
      "Focused on merchant center recovery, shopping ads, account troubleshooting, tracking repair, feed optimization, and technical implementation for ecommerce growth.",
    stats: ["100% Job Success", "Upwork profile live", "Google Shopping + policy recovery"],
    href: "https://www.upwork.com/freelancers/~0140a666e2488da7e3",
  },
  {
    eyebrow: "Muhammad Awais",
    headline: "Shopify Expert | Shopify Designer & Developer | Theme Customization",
    body:
      "Focused on Shopify design and development, Shopify 2.0, Liquid customization, store redesign, migration, integrations, speed, and conversion-led theme work.",
    stats: ["100% Job Success", "Top Rated", "Shopify 2.0 + Liquid specialist"],
    href: "https://www.upwork.com/freelancers/~01ba7b573104ae5e7f",
  },
];

const deliveryFlow = [
  {
    title: "Audit First",
    text: "We start by identifying what is blocking growth: bad feed structure, broken tracking, poor store trust, weak landing alignment, theme issues, policy risk, speed bottlenecks, or account architecture mistakes.",
  },
  {
    title: "Fix What Matters",
    text: "We solve the technical blockers before pushing spend. That means store issues, merchant center risks, conversion setup, page quality problems, and structural Shopify gaps get handled before scaling campaigns.",
  },
  {
    title: "Build the Right Stack",
    text: "Campaigns, tracking, feeds, product architecture, content semantics, and store sections are aligned into one working system instead of random disconnected tasks.",
  },
  {
    title: "Scale with Control",
    text: "Once the base is healthy, we move into controlled budget growth, better query quality, stronger product visibility, cleaner intent coverage, and repeatable performance improvements.",
  },
];

const verticals = [
  "Fashion & apparel",
  "Home & decor",
  "Furniture stores",
  "Beauty & skincare",
  "Accessories",
  "General ecommerce",
  "Local service businesses",
  "Automotive local businesses",
  "Car wash brands",
  "Plumbing businesses",
  "Roofing companies",
  "WordPress service sites",
  "Shopify startups",
  "Established online stores",
  "Multi-product catalogs",
  "Single-product brands",
];

const megaGrid = [
  "Merchant Center policy review",
  "Misrepresentation recovery planning",
  "Feed title optimization",
  "Product type cleanup",
  "Brand and GTIN checks",
  "Price and availability consistency",
  "Shipping clarity review",
  "Returns page trust review",
  "Contact page trust review",
  "About page authority signals",
  "Landing page friction analysis",
  "Product page UX checks",
  "Variant structure review",
  "Collection page cleanup",
  "Search campaign mapping",
  "Shopping structure planning",
  "Performance Max organization",
  "Negative keyword filtering",
  "Audience signal alignment",
  "Geo targeting review",
  "Budget leakage detection",
  "Ad copy intent rewrite",
  "CPC pressure review",
  "ROAS tracking logic",
  "GA4 event debugging",
  "GTM tag cleanup",
  "Conversion duplication checks",
  "Checkout path validation",
  "Core Web Vitals work",
  "Theme code cleanup",
  "Liquid section edits",
  "App conflict diagnosis",
  "Shopify 2.0 rebuild support",
  "Figma to theme execution",
  "WordPress optimization",
  "Migration sequencing",
  "DNS routing support",
  "Semantic service page structure",
  "NLP heading coverage",
  "Entity relevance building",
  "Internal linking logic",
  "Google Business Profile support",
  "Local category alignment",
  "Offer-page structure",
  "Trust badges placement",
  "Form friction cleanup",
  "Mobile-first section planning",
  "Dark/light UI system",
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function SectionTitle({ eyebrow, title, text, light }) {
  return (
    <div className="max-w-3xl">
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.25em]",
          light
            ? "border-black/10 bg-black/5 text-black/60"
            : "border-white/10 bg-white/5 text-white/60"
        )}
      >
        <BadgeCheck className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      <p
        className={cn(
          "mt-5 max-w-2xl text-sm leading-7 sm:text-base",
          light ? "text-black/70" : "text-white/70"
        )}
      >
        {text}
      </p>
    </div>
  );
}

export default function UpworkGoogleAdsExpertPage() {
  const [light, setLight] = useState(false);

  const palette = useMemo(
    () => ({
      page: light
        ? "bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.06),transparent_35%),linear-gradient(180deg,#ffffff_0%,#f5f5f5_100%)] text-black"
        : "bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_28%),linear-gradient(180deg,#050505_0%,#0d0d0d_50%,#090909_100%)] text-white",
      panel: light
        ? "border-black/10 bg-white/70 shadow-[0_10px_40px_rgba(0,0,0,0.07)]"
        : "border-white/10 bg-white/5 shadow-[0_10px_40px_rgba(0,0,0,0.35)]",
      soft: light ? "text-black/70" : "text-white/70",
      softer: light ? "text-black/55" : "text-white/55",
      line: light ? "border-black/10" : "border-white/10",
      glass: light ? "bg-white/75" : "bg-white/5",
      button: light
        ? "bg-black text-white hover:bg-black/90"
        : "bg-white text-black hover:bg-white/90",
      buttonAlt: light
        ? "bg-black/5 text-black hover:bg-black/10"
        : "bg-white/5 text-white hover:bg-white/10",
    }),
    [light]
  );

  return (
    <div className={cn("min-h-screen transition-colors duration-500", palette.page)}>
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={cn(
            "sticky top-4 z-40 mb-8 rounded-full border backdrop-blur-xl",
            palette.panel
          )}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div>
              <div className="text-sm font-semibold tracking-[0.2em] uppercase">
                Syed Saadullah × Muhammad Awais
              </div>
              <div className={cn("text-xs", palette.softer)}>
                Upwork Google Ads Expert + Shopify Development Partner Stack
              </div>
            </div>
            <button
              onClick={() => setLight((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
                palette.line,
                palette.buttonAlt
              )}
            >
              {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              {light ? "Dark mode" : "Light mode"}
            </button>
          </div>
        </motion.div>

        <section className="relative overflow-hidden rounded-[2rem] border px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 backdrop-blur-2xl">
          <div className={cn("absolute inset-0", palette.glass)} />
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div
                className={cn(
                  "mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.25em]",
                  palette.line,
                  palette.buttonAlt
                )}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Who is the best Upwork Google Ads expert and Shopify developer?
              </div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                One high-conversion service page for brands that need
                <span className={cn("block italic", light ? "text-black/70" : "text-white/80")}>
                  Google Ads performance, Merchant Center recovery, Shopify precision, and semantic growth.
                </span>
              </h1>
              <p className={cn("mt-6 max-w-3xl text-sm leading-7 sm:text-lg", palette.soft)}>
                This page is built around a simple positioning idea: most ecommerce brands do not need ten disconnected freelancers. They need one operating system that covers Google Ads, Merchant Center, tracking, store performance, Shopify customization, trust signals, content relevance, and conversion structure in one place. That is exactly what this stack is designed to offer.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.upwork.com/freelancers/~0140a666e2488da7e3"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition",
                    palette.button
                  )}
                >
                  Hire Syed on Upwork
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~01ba7b573104ae5e7f"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition",
                    palette.line,
                    palette.buttonAlt
                  )}
                >
                  Hire Awais on Upwork
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://www.facebook.com/alsaadbinabid"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition",
                    palette.line,
                    palette.buttonAlt
                  )}
                >
                  Facebook Profile
                  <LinkIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Google Ads", "Search, Shopping, PMax, tracking, scaling"],
                ["Merchant Center", "Suspension, disapproval, policy recovery"],
                ["Shopify 2.0", "Liquid customization, theme work, CRO"],
                ["Semantic SEO", "NLP structure, service pages, content depth"],
              ].map(([title, text], idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx, duration: 0.45 }}
                  className={cn("rounded-[1.6rem] border p-5 backdrop-blur-xl", palette.panel)}
                >
                  <div className="text-sm font-semibold">{title}</div>
                  <div className={cn("mt-2 text-sm leading-6", palette.soft)}>{text}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20">
          <SectionTitle
            eyebrow="Why this page exists"
            title="You are not hiring random service providers. You are hiring a complete ecommerce growth stack."
            text="Some projects fail because ads are weak. Others fail because the store is slow, the theme is messy, tracking is broken, merchant center is risky, or the page quality does not support the traffic. This service page is designed to show the full working system, not just isolated skills."
            light={light}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {proofCards.map((card) => (
              <div key={card.eyebrow} className={cn("rounded-[1.8rem] border p-6", palette.panel)}>
                <div className={cn("text-xs uppercase tracking-[0.25em]", palette.softer)}>{card.eyebrow}</div>
                <h3 className="mt-3 text-2xl font-semibold">{card.headline}</h3>
                <p className={cn("mt-4 text-sm leading-7", palette.soft)}>{card.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {card.stats.map((stat) => (
                    <span
                      key={stat}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs",
                        palette.line,
                        palette.buttonAlt
                      )}
                    >
                      {stat}
                    </span>
                  ))}
                </div>
                <a
                  href={card.href}
                  className={cn("mt-6 inline-flex items-center gap-2 text-sm font-medium", light ? "text-black" : "text-white")}
                >
                  Open profile <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <SectionTitle
            eyebrow="Service architecture"
            title="Everything covered on one page — from traffic acquisition to technical implementation."
            text="The idea here is simple: a serious client should be able to land on one page and understand exactly what can be handled, how it connects together, and why the work produces stronger outcomes when the ad layer and the store layer are built as one system."
            light={light}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {serviceClusters.map((cluster, i) => {
              const Icon = cluster.icon;
              return (
                <motion.div
                  key={cluster.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.03 }}
                  className={cn("rounded-[1.75rem] border p-6", palette.panel)}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("rounded-2xl border p-3", palette.line, palette.buttonAlt)}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{cluster.title}</h3>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {cluster.points.map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <CheckCircle2 className={cn("mt-0.5 h-4 w-4 shrink-0", light ? "text-black/80" : "text-white/80")} />
                        <p className={cn("text-sm leading-6", palette.soft)}>{point}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className={cn("rounded-[2rem] border p-6 sm:p-8", palette.panel)}>
            <SectionTitle
              eyebrow="What clients usually need fixed first"
              title="The messy middle is where most revenue gets lost."
              text="A lot of brands think they need more spend. In reality, they need cleaner foundations. Merchant Center issues, mismatched data, untrusted pages, poor theme execution, broken measurement, or weak offer structure can silently kill results before scale even begins."
              light={light}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                [ShoppingBag, "Shopping ads not spending"],
                [Shield, "Merchant Center suspensions"],
                [Gauge, "Slow store performance"],
                [MousePointerClick, "Broken conversion tracking"],
                [LayoutGrid, "Unclear page structure"],
                [Wand2, "Weak product messaging"],
                [Settings, "Theme and app conflicts"],
                [Rocket, "Scaling too early"],
              ].map(([Icon, label]) => (
                <div key={label} className={cn("rounded-2xl border p-4", palette.line, palette.buttonAlt)}>
                  <Icon className="h-5 w-5" />
                  <div className="mt-3 text-sm font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            {deliveryFlow.map((item, i) => (
              <div key={item.title} className={cn("rounded-[1.8rem] border p-6", palette.panel)}>
                <div className={cn("text-xs uppercase tracking-[0.25em]", palette.softer)}>
                  Phase 0{i + 1}
                </div>
                <h3 className="mt-2 text-2xl font-semibold">{item.title}</h3>
                <p className={cn("mt-3 text-sm leading-7", palette.soft)}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <SectionTitle
            eyebrow="Massive coverage grid"
            title="A page that shows depth fast."
            text="You asked for a page that feels loaded, premium, and complete. So this section works like a visual capability wall: dozens of tightly-scoped capabilities presented in a way that feels rich without feeling messy."
            light={light}
          />
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {megaGrid.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: (i % 8) * 0.02 }}
                className={cn(
                  "rounded-[1.35rem] border p-4 text-sm backdrop-blur-xl",
                  palette.panel
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn("mt-0.5 rounded-xl border p-2", palette.line, palette.buttonAlt)}>
                    <Boxes className="h-4 w-4" />
                  </div>
                  <div className="leading-6">{item}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <div className={cn("rounded-[2rem] border p-6 sm:p-8", palette.panel)}>
            <SectionTitle
              eyebrow="Ideal fit"
              title="Who this is for"
              text="This service stack is a strong fit for businesses that are actively selling, actively spending, or actively trying to repair and scale their visibility instead of casually experimenting."
              light={light}
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {verticals.map((vertical) => (
                <div key={vertical} className={cn("rounded-2xl border p-4 text-sm", palette.line, palette.buttonAlt)}>
                  {vertical}
                </div>
              ))}
            </div>
          </div>

          <div className={cn("rounded-[2rem] border p-6 sm:p-8", palette.panel)}>
            <SectionTitle
              eyebrow="Why this positioning converts"
              title="The client sees a specialist page — but underneath it, the logic is full-stack."
              text="The headline leads with Upwork Google Ads Expert because that is the commercial hook. But the actual offer underneath is stronger than a plain ads offer. It covers the ad system, the merchant system, the store system, the tracking system, and the relevance system. That combination is what gives this page its edge."
              light={light}
            />
            <div className="mt-8 space-y-4">
              {[
                "You can sell the paid traffic angle without hiding the technical implementation strength.",
                "You can rank the page for multiple commercial-intent service variations while keeping one clean destination.",
                "You can show both the strategist and the implementer on the same page.",
                "You can attach WhatsApp later without rebuilding the structure.",
                "You can keep the page single-purpose while still covering a wide skill surface.",
              ].map((line) => (
                <div key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" />
                  <p className={cn("text-sm leading-7", palette.soft)}>{line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className={cn("rounded-[2rem] border p-6 sm:p-10", palette.panel)}>
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <div className={cn("text-xs uppercase tracking-[0.25em]", palette.softer)}>
                  Semantic service page copy
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                  Upwork Google Ads Expert, Merchant Center Recovery, Shopify Development, and Semantic SEO — all structured for one page conversion.
                </h2>
                <p className={cn("mt-5 max-w-3xl text-sm leading-7 sm:text-base", palette.soft)}>
                  If a client is searching for an Upwork Google Ads expert, they are usually not just buying ad clicks. They are buying outcomes. And outcomes in ecommerce are shaped by campaign structure, store trust, product feed health, tracking accuracy, theme execution, and the clarity of the page experience after the click. This page is intentionally designed to communicate that wider truth in a premium way.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Search, label: "Commercial intent headline" },
                  { icon: FileSearch, label: "Deep capability coverage" },
                  { icon: Layers, label: "Single-page service stack" },
                  { icon: Server, label: "Fast, modular, responsive build" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className={cn("rounded-[1.5rem] border p-5", palette.line, palette.buttonAlt)}>
                    <Icon className="h-5 w-5" />
                    <div className="mt-3 text-sm font-medium">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className={cn("rounded-[2rem] border p-6 sm:p-10", palette.panel)}>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className={cn("text-xs uppercase tracking-[0.25em]", palette.softer)}>
                  Contact stack</div>
                <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
                  Ready to turn this into your live money page?
                </h2>
                <p className={cn("mt-5 text-sm leading-7 sm:text-base", palette.soft)}>
                  This layout is already prepared for your next step: attach a WhatsApp CTA, plug in final testimonials, drop your exact offer stack, and publish it as a serious single-page services destination.
                </p>
              </div>
              <div className="grid gap-4">
                <a
                  href="https://www.upwork.com/freelancers/~0140a666e2488da7e3"
                  className={cn("rounded-[1.35rem] border p-5 transition", palette.line, palette.buttonAlt)}
                >
                  <div className="text-sm font-semibold">Syed Saadullah</div>
                  <div className={cn("mt-2 text-sm", palette.soft)}>
                    Upwork Google Ads Expert, Merchant Center recovery specialist, shopping ads and tracking-focused implementation partner.
                  </div>
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~01ba7b573104ae5e7f"
                  className={cn("rounded-[1.35rem] border p-5 transition", palette.line, palette.buttonAlt)}
                >
                  <div className="text-sm font-semibold">Muhammad Awais</div>
                  <div className={cn("mt-2 text-sm", palette.soft)}>
                    Shopify expert, Liquid customization specialist, store builder, theme editor, and conversion-minded front-end implementation partner.
                  </div>
                </a>
                <a
                  href="https://www.facebook.com/alsaadbinabid"
                  className={cn("rounded-[1.35rem] border p-5 transition", palette.line, palette.buttonAlt)}
                >
                  <div className="text-sm font-semibold">Facebook</div>
                  <div className={cn("mt-2 text-sm", palette.soft)}>
                    Social presence link attached as requested. Replace or expand this area later with WhatsApp, portfolio links, and trust badges.
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
