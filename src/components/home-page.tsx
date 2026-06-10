import { useState } from "react";
import {
  ArrowRight, Sparkles, Search, MousePointerClick, Share2, FileText, Mail,
  Workflow, Palette, Target, CheckCircle2, TrendingUp, ShieldCheck, BarChart3,
  Users2, Rocket, UserCheck, Star, Quote, Phone, MapPin, MailIcon, Check,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { HeroDashboard } from "@/components/hero-dashboard";
import { Counter, useInView } from "@/components/counter";

export function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <SiteHeader />
      <Hero />
      <SocialProof />
      <Services />
      <WhyUs />
      <CaseStudies />
      <Testimonials />
      <Pricing />
      <AuditForm />
      <Footer />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28">
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.27 0.04 257 / 0.08) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              Trusted by 200+ growing brands
            </div>

            <h1 className="mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] text-primary">
              Accelerate Business Growth With{" "}
              <span className="text-gradient">Data-Driven</span> Marketing
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-foreground/70 leading-relaxed">
              Generate more leads, increase conversions, and scale revenue with
              proven digital marketing strategies engineered by senior strategists,
              not generalists.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#audit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md hover:shadow-glow hover:bg-brand transition-all"
              >
                Book Free Strategy Call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#cases"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-border px-6 py-3.5 text-sm font-semibold text-primary hover:border-brand hover:text-brand transition-all"
              >
                View Case Studies
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-accent" /> No contracts
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-accent" /> 30-min audit
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-accent" /> Senior team
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: "120ms" }}>
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SOCIAL PROOF ---------- */
const LOGOS = ["Stripe", "Linear", "Notion", "Figma", "Vercel", "Webflow", "Ramp"];
const STATS = [
  { value: 500, suffix: "+", label: "Campaigns Managed" },
  { value: 200, suffix: "+", label: "Happy Clients" },
  { value: 95, suffix: "%", label: "Retention Rate" },
  { value: 10, prefix: "$", suffix: "M+", label: "Revenue Generated" },
];

function SocialProof() {
  return (
    <section className="border-y border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          Powering growth at category-defining brands
        </p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-8 gap-y-6 items-center">
          {LOGOS.map((l) => (
            <div
              key={l}
              className="text-center font-display text-lg sm:text-xl font-bold text-foreground/30 hover:text-primary transition-colors"
            >
              {l}
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center px-4 py-6 rounded-2xl bg-secondary/50">
              <div className="font-display text-3xl sm:text-4xl font-bold text-gradient">
                <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="mt-1.5 text-sm font-medium text-foreground/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
const SERVICES = [
  { icon: Search, title: "SEO", desc: "Rank for buyer-intent keywords with technical, content & link strategies." },
  { icon: MousePointerClick, title: "PPC Advertising", desc: "Google, Meta & LinkedIn ads engineered for ROAS, not vanity clicks." },
  { icon: Share2, title: "Social Media", desc: "Build community & demand across the channels your audience lives on." },
  { icon: FileText, title: "Content Marketing", desc: "Strategy, editorial & SEO-led content that compounds traffic monthly." },
  { icon: Mail, title: "Email Marketing", desc: "Lifecycle, nurture & broadcast campaigns that drive 30%+ of revenue." },
  { icon: Workflow, title: "Marketing Automation", desc: "Connect HubSpot, Klaviyo & Zapier so leads never fall through cracks." },
  { icon: Palette, title: "Branding", desc: "Identity systems and positioning that make you instantly recognizable." },
  { icon: Target, title: "Conversion Optimization", desc: "A/B test, heatmap & rebuild funnels to double conversion rates." },
];

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="What we do"
          title={<>Full-stack growth, <span className="text-gradient">end to end</span></>}
          sub="A senior team across paid, organic, lifecycle and creative — all rowing in the same direction toward your revenue goal."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon: Icon, title, desc, delay }: { icon: typeof Search; title: string; desc: string; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`group relative rounded-2xl bg-white border border-border p-6 hover:border-brand/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 ${
        inView ? "animate-fade-up" : "opacity-0"
      }`}
    >
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-md group-hover:scale-110 transition-transform">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-display font-bold text-lg text-primary">{title}</h3>
      <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{desc}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand opacity-0 group-hover:opacity-100 transition-opacity">
        Learn more <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

/* ---------- WHY US ---------- */
const REASONS = [
  { icon: TrendingUp, title: "Proven ROI", desc: "Average 4.8× ROAS across 200+ active accounts." },
  { icon: ShieldCheck, title: "Transparent Reporting", desc: "Real-time dashboards. No black boxes, ever." },
  { icon: BarChart3, title: "Data-Driven Decisions", desc: "Every test, creative and budget call backed by data." },
  { icon: Users2, title: "Dedicated Team", desc: "Senior strategists assigned — no junior account managers." },
  { icon: Rocket, title: "Faster Growth", desc: "Sprint cadence ships campaigns in days, not weeks." },
  { icon: UserCheck, title: "Personalized Strategies", desc: "Built around your funnel, not a recycled playbook." },
];

function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28 bg-gradient-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.62 0.20 252 / 0.4), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.75 0.18 158 / 0.3), transparent 50%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent">Why AdVantage</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
            The agency built like a <span className="text-gradient">growth team</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/70">
            Six commitments that make us a category-of-one partner — not just another vendor.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REASONS.map((r) => (
            <div
              key={r.title}
              className="group glass-dark rounded-2xl p-6 hover:border-white/25 transition-all hover:-translate-y-1"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand">
                <r.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 font-display font-bold text-lg text-white">{r.title}</h3>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CASE STUDIES ---------- */
const CASES = [
  {
    tag: "SaaS",
    company: "Lumenly",
    headline: "412% increase in qualified pipeline",
    metric: "412%",
    metricLabel: "Pipeline Growth",
    before: 24,
    after: 91,
    notes: "12 months · PPC + SEO + CRO",
    color: "from-[#007BFF] to-[#00D084]",
  },
  {
    tag: "E-commerce",
    company: "Northbound Co.",
    headline: "$3.4M new revenue in 9 months",
    metric: "5.7×",
    metricLabel: "Return on Ad Spend",
    before: 1.2,
    after: 5.7,
    notes: "Meta + Klaviyo lifecycle",
    color: "from-[#0A2540] to-[#007BFF]",
  },
  {
    tag: "Healthcare",
    company: "Mendalla Health",
    headline: "3.8× more booked consultations",
    metric: "286%",
    metricLabel: "Lead Volume",
    before: 180,
    after: 695,
    notes: "Local SEO + landing pages",
    color: "from-[#00D084] to-[#007BFF]",
  },
];

function CaseStudies() {
  return (
    <section id="cases" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Proof, not promises"
          title={<>Results that move the <span className="text-gradient">P&amp;L</span></>}
          sub="A snapshot of recent client wins across industries. Every number audited and reviewed."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {CASES.map((c) => {
            const pct = Math.min(100, (c.after / Math.max(c.after, c.before * 1.2)) * 100);
            const pctBefore = (c.before / c.after) * pct;
            return (
              <article key={c.company} className="group relative rounded-2xl bg-white border border-border overflow-hidden hover:shadow-elegant transition-all">
                <div className={`h-1.5 bg-gradient-to-r ${c.color}`} />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">{c.tag}</span>
                    <span className="text-xs text-muted-foreground">{c.notes}</span>
                  </div>
                  <h3 className="mt-3 font-display font-bold text-xl text-primary leading-snug">
                    {c.headline}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.company}</p>

                  {/* before/after bars */}
                  <div className="mt-6 space-y-3">
                    <BarRow label="Before" pct={pctBefore} tone="muted" value={typeof c.before === 'number' && c.before < 10 ? `${c.before}×` : c.before.toLocaleString()} />
                    <BarRow label="After"  pct={pct} tone="brand" value={typeof c.after === 'number' && c.after < 10 ? `${c.after}×` : c.after.toLocaleString()} />
                  </div>

                  <div className="mt-6 flex items-end justify-between pt-5 border-t border-border">
                    <div>
                      <p className="font-display font-bold text-3xl text-gradient leading-none">{c.metric}</p>
                      <p className="text-xs text-muted-foreground mt-1">{c.metricLabel}</p>
                    </div>
                    <a href="#" className="text-sm font-semibold text-primary inline-flex items-center gap-1 group-hover:text-brand transition-colors">
                      Read story <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BarRow({ label, pct, tone, value }: { label: string; pct: number; tone: "muted" | "brand"; value: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref}>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="font-display font-bold text-primary">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className={`h-full rounded-full ${tone === "brand" ? "bg-gradient-brand" : "bg-foreground/20"}`}
          style={{ width: inView ? `${pct}%` : "0%", transition: "width 1.2s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </div>
    </div>
  );
}

/* ---------- TESTIMONIALS ---------- */
const TESTIMONIALS = [
  {
    quote: "AdVantage rebuilt our entire funnel in six weeks. We hit our quarterly lead target in 38 days and haven't looked back since.",
    name: "Sarah Chen",
    role: "VP Marketing",
    company: "Lumenly",
    rating: 5,
  },
  {
    quote: "Finally an agency that talks revenue, not impressions. Our ROAS went from 1.2× to 5.7× in two quarters. Their team feels like our team.",
    name: "Marcus Reid",
    role: "Founder & CEO",
    company: "Northbound Co.",
    rating: 5,
  },
  {
    quote: "Strategic, transparent and shockingly fast. The dashboard alone is worth the engagement — we always know exactly where every dollar is.",
    name: "Dr. Priya Mendalla",
    role: "Clinical Director",
    company: "Mendalla Health",
    rating: 5,
  },
];

function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  return (
    <section className="py-20 sm:py-28 bg-secondary/40">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHead
          eyebrow="Loved by operators"
          title={<>Don't take our word for it</>}
          sub="200+ client partners. 95% retention. Here's what they say."
        />

        <div className="mt-14 relative rounded-3xl bg-white border border-border p-8 sm:p-12 shadow-elegant">
          <Quote className="absolute -top-5 left-8 h-10 w-10 text-brand bg-white p-2 rounded-xl border border-border" />
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: t.rating }).map((_, n) => (
              <Star key={n} className="h-4 w-4 fill-[#FFB400] text-[#FFB400]" />
            ))}
          </div>
          <blockquote className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-primary leading-snug">
            "{t.quote}"
          </blockquote>

          <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-brand grid place-items-center text-white font-display font-bold">
                {t.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <p className="font-display font-bold text-primary">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role} · {t.company}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, n) => (
                <button
                  key={n}
                  onClick={() => setI(n)}
                  aria-label={`Testimonial ${n + 1}`}
                  className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-primary" : "w-2 bg-border"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PRICING ---------- */
const PLANS = [
  {
    name: "Starter",
    price: "2,500",
    desc: "For early-stage startups validating channels.",
    features: ["1 marketing channel", "Bi-weekly strategy call", "Monthly reporting", "Email support"],
  },
  {
    name: "Growth",
    price: "6,500",
    desc: "Most popular for scaling SaaS & e-commerce.",
    features: ["Up to 3 channels", "Weekly strategy call", "Real-time dashboard", "Dedicated strategist", "CRO + landing pages", "Slack channel access"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For complex organizations & multi-brand.",
    features: ["Unlimited channels", "Embedded growth pod", "Custom integrations", "Quarterly QBR", "Dedicated CSM"],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Pricing"
          title={<>Plans that scale with you</>}
          sub="Transparent retainers. No long-term contracts. Cancel anytime."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-5 items-stretch">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl p-8 flex flex-col ${
                p.featured
                  ? "bg-gradient-dark text-white shadow-elegant lg:scale-[1.04] border border-white/10"
                  : "bg-white border border-border"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                  Most Popular
                </span>
              )}
              <h3 className={`font-display font-bold text-xl ${p.featured ? "text-white" : "text-primary"}`}>{p.name}</h3>
              <p className={`mt-1.5 text-sm ${p.featured ? "text-white/65" : "text-muted-foreground"}`}>{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                {p.price !== "Custom" && <span className={`text-sm ${p.featured ? "text-white/65" : "text-muted-foreground"}`}>$</span>}
                <span className={`font-display font-bold text-5xl ${p.featured ? "text-white" : "text-primary"}`}>{p.price}</span>
                {p.price !== "Custom" && <span className={`text-sm ${p.featured ? "text-white/65" : "text-muted-foreground"}`}>/mo</span>}
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-brand-accent" : "text-brand"}`} />
                    <span className={p.featured ? "text-white/85" : "text-foreground/80"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#audit"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  p.featured
                    ? "bg-white text-primary hover:bg-brand-accent"
                    : "bg-primary text-primary-foreground hover:bg-brand"
                }`}
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- AUDIT FORM ---------- */
function AuditForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="audit" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand">Free Marketing Audit</p>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary leading-[1.1]">
              Get a <span className="text-gradient">$2,500 audit</span> of your marketing — free
            </h2>
            <p className="mt-5 text-base sm:text-lg text-foreground/70">
              In 48 hours, you'll receive a 12-page report on your funnel, paid spend,
              SEO and conversion gaps — with a prioritized 90-day action plan.
            </p>

            <ul className="mt-6 space-y-3">
              {["Full funnel + analytics review", "Competitor benchmark", "Paid media efficiency report", "90-day growth roadmap"].map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/80">
                  <CheckCircle2 className="h-4 w-4 text-brand-accent" /> {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-brand opacity-20 blur-3xl rounded-full" />
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="relative glass shadow-elegant rounded-3xl p-7 sm:p-9"
            >
              {submitted ? (
                <div className="text-center py-10">
                  <div className="mx-auto h-14 w-14 grid place-items-center rounded-full bg-brand-accent/20">
                    <CheckCircle2 className="h-7 w-7 text-brand-accent" />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-2xl text-primary">You're in.</h3>
                  <p className="mt-2 text-foreground/70">A senior strategist will reach out within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-display font-bold text-2xl text-primary">Claim your free audit</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">No credit card. 48-hour turnaround.</p>

                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <Field label="Full name" name="name" placeholder="Jane Doe" required />
                    <Field label="Work email" name="email" type="email" placeholder="jane@company.com" required />
                    <Field label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
                    <Field label="Company" name="company" placeholder="Acme Inc." required />
                    <div className="sm:col-span-2">
                      <Field label="Website" name="website" type="url" placeholder="https://acme.com" required />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md hover:bg-brand hover:shadow-glow transition-all"
                  >
                    Get My Free Audit <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-3 text-[11px] text-center text-muted-foreground">
                    By submitting, you agree to our privacy policy. We respect your inbox.
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-foreground/70">{label}{required && <span className="text-brand"> *</span>}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={200}
        className="mt-1.5 w-full rounded-xl bg-white/80 border border-border px-4 py-2.5 text-sm text-primary placeholder:text-muted-foreground/60 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 transition"
      />
    </label>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer id="contact" className="bg-gradient-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none">
                  <path d="M4 18 L10 6 L14 14 L20 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="20" cy="4" r="1.8" fill="currentColor"/>
                </svg>
              </div>
              <span className="font-display text-xl font-bold">AdVantage</span>
            </div>
            <p className="mt-4 text-sm text-white/65 max-w-xs">
              Turning clicks into customers for ambitious brands worldwide.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/65">
              <p className="flex items-center gap-2"><MailIcon className="h-4 w-4 text-brand-accent" /> hello@advantage.co</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-accent" /> +1 (415) 555-0192</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-accent" /> San Francisco · New York · London</p>
            </div>
          </div>

          <FooterCol title="Services" items={["SEO", "PPC Advertising", "Social Media", "Content", "Email", "CRO"]} />
          <FooterCol title="Company" items={["About", "Case Studies", "Careers", "Press", "Contact"]} />
          <FooterCol title="Resources" items={["Blog", "Guides", "Free Audit", "Pricing", "Help Center"]} />
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/55">© {new Date().getFullYear()} AdVantage Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-white/55">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-display font-semibold text-sm text-white">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="text-sm text-white/65 hover:text-white transition-colors">{i}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- SHARED ---------- */
function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
      <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary leading-[1.1]">
        {title}
      </h2>
      <p className="mt-5 text-base sm:text-lg text-foreground/70">{sub}</p>
    </div>
  );
}
