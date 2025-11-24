// app/(marketing)/page.tsx or src/app/page.tsx
// Temporary brand: Aegis
// Stack: Next.js + TailwindCSS
// Notes: Drop this into a Next.js project with Tailwind configured. Replace placeholders as needed.

import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <Navbar />
      <Hero />
      <LogosBar />
      <ProblemSolution />
      <Features />
      <HowItWorks />
      <Security />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">A</div>
          <span className="font-semibold tracking-tight">Aegis</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#features" className="hover:text-slate-600">Features</a>
          <a href="#how" className="hover:text-slate-600">How it Works</a>
          <a href="#pricing" className="hover:text-slate-600">Pricing</a>
          <a href="#security" className="hover:text-slate-600">Security</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#pricing" className="hidden sm:inline-flex px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-100">Get Early Access</a>
          <a href="https://calendly.com/your-calendly/demo" className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Book a Demo</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">AI you can trust with your data.</h1>
          <p className="mt-5 text-lg text-slate-600">Aegis is a secure AI workspace for Microsoft 365 organizations. Chat with your documents and data using Azure OpenAI — with Entra SSO, tenant isolation, audit trails, and data loss protections built in.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://calendly.com/your-calendly/demo" className="px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Book a Demo</a>
            <a href="#features" className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-100">See Features</a>
          </div>
          <p className="mt-4 text-sm text-slate-500">Built on Microsoft Azure • Entra ID SSO • Private by design</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
          <div className="text-sm text-slate-500 mb-2">Secure chat</div>
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
            <div className="text-slate-700"><span className="font-semibold">You</span>: Summarize the latest engagement letter template for client intake.</div>
            <div className="mt-3 text-slate-700"><span className="font-semibold">Aegis</span>: Here’s an executive summary, key obligations, and flagged clauses. <span className="text-slate-500">(Citations: Intake-Guide.pdf §3, Engagement-Letter.docx §7)</span></div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border p-3">
              <div className="text-xs text-slate-500">Access</div>
              <div className="font-semibold">Entra SSO</div>
            </div>
            <div className="rounded-xl border p-3">
              <div className="text-xs text-slate-500">Security</div>
              <div className="font-semibold">Tenant Isolation</div>
            </div>
            <div className="rounded-xl border p-3">
              <div className="text-xs text-slate-500">Compliance</div>
              <div className="font-semibold">Audit Trails</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogosBar() {
  return (
    <section className="py-6 border-y border-slate-200 bg-white/60">
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-6 text-slate-500 text-sm">
        <span>Built on</span>
        <Badge>Microsoft Azure</Badge>
        <Badge>Azure OpenAI</Badge>
        <Badge>Entra ID (Azure AD)</Badge>
        <Badge>Azure SQL / Blob</Badge>
        <Badge>Azure Cognitive Search</Badge>
      </div>
    </section>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 rounded-full border border-slate-300 bg-slate-50">{children}</span>
  );
}

function ProblemSolution() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">The challenge</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">Organizations are eager to embrace AI, yet leadership fears data exposure, cross-tenant leaks, and compliance failures. Off-the-shelf chatbots lack governance, security controls, and reliable auditability.</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">The Aegis solution</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">Aegis delivers an AI workspace designed for trust: Entra SSO and MFA, strict tenant isolation, governed RAG pipelines, and exportable audit trails. Compliance isn’t an afterthought — it’s built in from day one.</p>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      title: "Identity & Access",
      desc: "Enterprise-ready authentication with Entra ID SSO, MFA, and least-privilege RBAC.",
    },
    {
      title: "Governed Retrieval",
      desc: "Per-tenant document indexes, sensitivity tagging, and source citations with every answer.",
    },
    {
      title: "Compliance Dashboard",
      desc: "Immutable logs, exportable reports, and evidence packs for audits and certifications.",
    },
    {
      title: "Secure by Default",
      desc: "Private Azure endpoints, Key Vault secret management, and Defender for Cloud posture checks.",
    },
    {
      title: "Admin Controls",
      desc: "Granular access reviews, retention policies, and data lifecycle management.",
    },
    {
      title: "Fast Deployment",
      desc: "Azure-native integration enables pilots in weeks, not quarters.",
    },
  ];
  return (
    <section id="features" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight">Key capabilities</h2>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((f) => (
          <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      step: "1",
      title: "Connect securely",
      desc: "Authenticate with Microsoft 365 (Entra ID). Establish your workspace and invite your team.",
    },
    {
      step: "2",
      title: "Ingest confidently",
      desc: "Upload documents to Azure Blob. Files are classified, chunked, embedded, and indexed — scoped to your tenant.",
    },
    {
      step: "3",
      title: "Ask with guardrails",
      desc: "Query your data. Retrieval is filtered by roles and sensitivity labels. Every answer is cited.",
    },
    {
      step: "4",
      title: "Audit with ease",
      desc: "Track usage: who asked what, which sources were referenced, and export logs for compliance.",
    },
  ];
  return (
    <section id="how" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight">How Aegis works</h2>
      <div className="mt-10 grid md:grid-cols-4 gap-6">
        {steps.map((s) => (
          <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">{s.step}</div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Security() {
  return (
    <section id="security" className="max-w-6xl mx-auto px-4 py-20">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <h2 className="text-3xl font-bold tracking-tight">Security & compliance by default</h2>
        <ul className="mt-8 grid md:grid-cols-2 gap-4 text-sm text-slate-700 list-disc pl-5">
          <li>Microsoft Entra SSO, MFA, and Conditional Access enforced</li>
          <li>Least-privilege RBAC with just-in-time access and per-tenant isolation</li>
          <li>Azure OpenAI through private networking; no public endpoints</li>
          <li>Secrets stored in Azure Key Vault; managed identities for apps</li>
          <li>Continuous monitoring via Azure Monitor, Defender for Cloud, and Sentinel</li>
          <li>Customizable retention policies and full customer data export</li>
        </ul>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight">Early-access pricing</h2>
      <p className="mt-3 text-slate-600">Transparent plans. All include SSO, tenant isolation, and governed retrieval.</p>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <Plan
          name="Team"
          price="$499/mo"
          blurb="For small teams starting with secure AI."
          features={["Up to 25 users","SSO (Entra)","Document chat with citations","Email support"]}
        />
        <Plan
          name="Business"
          price="$1,499/mo"
          blurb="For growing organizations with compliance needs."
          features={["Up to 100 users","Conditional Access & DLP toggles","Audit exports & usage analytics","Priority support"]}
          highlight
        />
        <Plan
          name="Enterprise"
          price="Custom"
          blurb="For enterprises with bespoke requirements."
          features={["Private Link, VNet integration","Custom retention & residency","SLA & SSO integrations","Dedicated onboarding"]}
        />
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-12 text-center shadow-sm">
        <h2 className="text-3xl font-bold tracking-tight">Ready to pilot secure AI?</h2>
        <p className="mt-3 text-slate-600">Join the early-access program and receive white-glove onboarding for your Microsoft 365 environment.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://calendly.com/your-calendly/demo" className="px-6 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Book a Demo</a>
          <a href="mailto:founder@aegis.app?subject=Early%20Access%20Request" className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100">Request Early Access</a>
        </div>
      </div>
    </section>
  );
}
function Plan({ name, price, blurb, features, highlight = false, ctaHref = "https://calendly.com/your-calendly/demo", ctaLabel = "Request a Demo" }: { name: string; price: string; blurb: string; features: string[]; highlight?: boolean; ctaHref?: string; ctaLabel?: string }) {
  return (
    <article
      className={`rounded-3xl p-6 bg-white shadow-sm border transition ${
        highlight ? "border-slate-900" : "border-slate-200 hover:shadow-md"
      }`}
      aria-label={`${name} plan`}
    >
      <header className="flex items-baseline justify-between">
        <h3 className="text-xl font-semibold">{name}</h3>
        <div className="text-2xl font-bold">{price}</div>
      </header>
      <p className="mt-2 text-sm text-slate-600">{blurb}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-700 list-disc pl-4">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <a
        href={ctaHref}
        className={`mt-6 inline-block w-full text-center px-4 py-2 rounded-xl ${
          highlight
            ? "bg-slate-900 text-white hover:bg-slate-800"
            : "border border-slate-300 hover:bg-slate-100"
        }`}
      >
        {ctaLabel}
      </a>
    </article>
  );
}



function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold">A</div>
          <span>© {new Date().getFullYear()} Aegis</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#security" className="hover:text-slate-700">Security</a>
          <a href="#pricing" className="hover:text-slate-700">Pricing</a>
          <a href="#" className="hover:text-slate-700">Docs</a>
          <a href="mailto:founder@aegis.app" className="hover:text-slate-700">Contact</a>
        </div>
      </div>
    </footer>
  );
}
