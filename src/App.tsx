import React from "react";

const sections = [
  { id: "intro", label: "Intro" },
  { id: "market", label: "Market" },
  { id: "differentiation", label: "Why Us" },
  { id: "traction", label: "Traction" },
  { id: "strategy", label: "Growth" },
  { id: "funding", label: "Funding" },
  { id: "contact", label: "Contact" },
];

// Monthly Shopify gross sales (USD) Jun 2024 – Nov 2025
const monthlyRevenue = [
  { month: "Jun 24", value: 21392.05 },
  { month: "Jul 24", value: 12457.01 },
  { month: "Aug 24", value: 17389.17 },
  { month: "Sept 24", value: 17048.47 },
  { month: "Oct 24", value: 24601.03 },
  { month: "Nov 24", value: 35351.49 },
  { month: "Dec 24", value: 32244.33 },
  { month: "Jan 25", value: 33872.64 },
  { month: "Feb 25", value: 26072.1 },
  { month: "Mar 25", value: 37173.65 },
  { month: "Apr 25", value: 42799.3 },
  { month: "May 25", value: 60789.56 },
  { month: "Jun 25", value: 80986.75 },
  { month: "Jul 25", value: 80733.91 },
  { month: "Aug 25", value: 89024.11 },
  { month: "Sept 25", value: 58252.31 },
  { month: "Oct 25", value: 58722.84 },
  { month: "Nov 25", value: 128959.65 },
];

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 border-b border-emerald-100 bg-[#fdf8f0]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-emerald-400" />
          <span className="text-sm font-semibold tracking-wide text-emerald-900">
            RestOrganic
          </span>
        </div>
        <nav className="hidden gap-4 text-xs font-medium text-slate-700 sm:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full px-3 py-1 text-[0.7rem] uppercase tracking-wide text-slate-600 transition hover:bg-emerald-100 hover:text-emerald-900"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wide text-emerald-900">
      {children}
    </span>
  );
}

function StatCard({ label, value, note }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-slate-50 p-4 shadow-sm">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">
        {label}
      </span>
      <span className="text-2xl font-semibold text-emerald-700">{value}</span>
      {note && <span className="text-xs text-slate-600">{note}</span>}
    </div>
  );
}

function App() {
  const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.value));
  const yTicks = [0, 25000, 50000, 75000, 100000, 125000];
  const avgMonthlyGrowth = 0.168;
  const projectedMonths = 24;
  const projectedMonthLabels = [
    "Dec 25",
    "Jan 26",
    "Feb 26",
    "Mar 26",
    "Apr 26",
    "May 26",
    "Jun 26",
    "Jul 26",
    "Aug 26",
    "Sept 26",
    "Oct 26",
    "Nov 26",
    "Dec 26",
    "Jan 27",
    "Feb 27",
    "Mar 27",
    "Apr 27",
    "May 27",
    "Jun 27",
    "Jul 27",
    "Aug 27",
    "Sept 27",
    "Oct 27",
    "Nov 27",
  ];

  const projectedRevenue = (() => {
    const data = [];
    let lastValue = monthlyRevenue[monthlyRevenue.length - 1].value;
    for (let i = 0; i < projectedMonths; i += 1) {
      lastValue = lastValue * (1 + avgMonthlyGrowth);
      data.push({
        month: projectedMonthLabels[i] ?? `M+${i + 1}`,
        value: lastValue,
      });
    }
    return data;
  })();

  const maxProjectedRevenue = Math.max(...projectedRevenue.map((m) => m.value));
  const projectedYTicks = [
    0,
    maxProjectedRevenue * 0.25,
    maxProjectedRevenue * 0.5,
    maxProjectedRevenue * 0.75,
    maxProjectedRevenue,
  ];

  return (
    <div
      className="min-h-screen bg-white text-slate-900"
      style={{ scrollBehavior: "smooth" }}
    >
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:pt-28">
        {/* Intro / Hero */}
        <section
          id="intro"
          className="flex min-h-[70vh] flex-col items-start justify-center gap-8 border-b border-slate-200 pb-16 pt-10"
        >
          <Pill>Investor Deck · Interactive Web</Pill>
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Building the world&apos;s most trusted organic latex pillow brand.
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              RestOrganic is a vertically integrated, globally expanding sleep
              brand. We manufacture our own certified organic latex pillows and
              deliver directly to customers in Australia, North America and
              beyond.
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-600">
              <span className="rounded-full bg-slate-100 px-3 py-1">
                DTC · E-commerce
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1">
                Vertically Integrated
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1">
                Sustainable Materials
              </span>
            </div>
          </div>
        </section>

        {/* Market Opportunity */}
        <section
          id="market"
          className="space-y-8 border-b border-slate-200 py-16"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <Pill>Market Opportunity</Pill>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Consumers are upgrading to non-toxic, eco-friendly sleep.
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Macro shift
              </h3>
              <p>
                Growing global awareness of indoor air quality, allergies and
                chemical exposure is driving demand for natural, certified
                bedding.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                White-label market
              </h3>
              <p>
                Most &ldquo;organic&rdquo; pillows are generic products from
                shared factories with limited transparency and minimal product
                innovation.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Category growth
              </h3>
              <p>
                Bedding is a multi-billion dollar category; the organic segment
                is the fastest growing slice, with strong willingness to pay for
                healthier, longer-lasting products.
              </p>
            </div>
          </div>
        </section>

        {/* Differentiation */}
        <section
          id="differentiation"
          className="space-y-8 border-b border-slate-200 py-16"
        >
          <Pill>Why RestOrganic Wins</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            We own the product, the process and the story.
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Vertically integrated
              </h3>
              <p>
                We control production end-to-end, from raw latex to finished
                pillow. This enables superior quality control, margin protection
                and product innovation that white-label competitors can&apos;t
                match.
              </p>
              <h3 className="mt-6 text-sm font-semibold text-slate-900">
                Custom-engineered comfort
              </h3>
              <p>
                Our pin-mould design creates responsive latex that instantly
                adapts to the head and neck while allowing airflow for a cooler
                night&apos;s sleep.
              </p>
            </div>
            <div className="space-y-4 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Certified organic materials
              </h3>
              <p>
                We use certified organic latex that is naturally hypoallergenic,
                durable and biodegradable, aligning with conscious consumer
                values.
              </p>
              <h3 className="mt-6 text-sm font-semibold text-slate-900">
                Global reach
              </h3>
              <p>
                Our Shopify-based infrastructure and fulfilment network allow us
                to serve customers efficiently across Australia, the US and
                Canada, with further expansion planned.
              </p>
            </div>
          </div>
        </section>

        {/* Traction */}
        <section
          id="traction"
          className="space-y-8 border-b border-slate-200 py-16"
        >
          <Pill>18-Month Traction</Pill>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Strong, compounding revenue growth.
              </h2>
              <p className="text-sm text-slate-600">
                From Jun 2024 to Nov 2025, RestOrganic has scaled over 18 months
                from early validation to a meaningful, growing revenue base with
                seasonal peaks around key retail moments.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Gross sales (Over 18 months)"
              value="$857k USD"
              note="Driven by DTC pillow sales across AU, US & CA"
            />
            <StatCard
              label="Gross sales (Last 6 months)"
              value="$497k USD"
              note="Total gross sales over the last 6 months"
            />
            <StatCard
              label="Best month (Nov 25)"
              value="$129k USD"
              note="Major uplift during key retail periods"
            />
            <StatCard
              label="18-month revenue growth"
              value={`${(
                ((monthlyRevenue[monthlyRevenue.length - 1].value -
                  monthlyRevenue[0].value) /
                  monthlyRevenue[0].value) *
                100
              ).toFixed(0)}%`}
              note="Change in monthly gross sales from Jun 24 to Nov 25"
            />
            <StatCard
              label="Avg month-to-month growth (18 months)"
              value={`${(
                (monthlyRevenue.slice(1).reduce((acc, m, i) => {
                  const prev = monthlyRevenue[i].value;
                  const change = (m.value - prev) / prev;
                  return acc + change;
                }, 0) /
                  (monthlyRevenue.length - 1)) *
                100
              ).toFixed(1)}%`}
              note="Average monthly compounded growth rate across 18 months"
            />
          </div>
        </section>

        {/* Revenue chart – standalone section */}
        <section
          id="revenue"
          className="space-y-6 border-b border-slate-200 py-16"
        >
          <Pill>Revenue Overview</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Monthly gross sales with clear trend.
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            18 months of Shopify gross payments (USD), visualised as a bar chart
            from Jun 2024 to Nov 2025.
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-gradient-to-tr from-emerald-50 via-emerald-50 to-white p-5 sm:p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Monthly gross sales (USD)
            </p>
            <div className="flex gap-4">
              {/* Y-axis */}
              <div className="flex flex-col justify-between text-[0.65rem] text-slate-500">
                {yTicks
                  .slice()
                  .reverse()
                  .map((t) => (
                    <span key={t}>${t / 1000}k</span>
                  ))}
              </div>

              {/* Chart area */}
              <div className="relative flex-1 h-64">
                {/* Y grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between py-2">
                  {yTicks.map((t) => (
                    <div key={t} className="h-px w-full bg-emerald-100" />
                  ))}
                </div>

                {/* Bars */}
                <div className="relative z-10 flex h-full items-end gap-2 py-2">
                  {monthlyRevenue.map((m) => {
                    const heightPct = (m.value / maxRevenue) * 100;
                    return (
                      <div
                        key={m.month}
                        className="relative flex-1 flex h-full flex-col justify-end text-center text-[0.6rem] text-slate-600 group"
                      >
                        <div
                          className="mx-auto w-full max-w-[20px] rounded-full bg-emerald-500/80"
                          style={{ height: `${heightPct}%`, minHeight: "2px" }}
                        />
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-[0.65rem] text-slate-900 opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap border border-emerald-100 shadow-lg">
                          {`$${m.value.toLocaleString("en-US", {
                            maximumFractionDigits: 0,
                          })}`}
                        </div>
                        <div className="mt-1 truncate">{m.month}</div>
                      </div>
                    );
                  })}
                </div>

                {/* X-axis label */}
                <div className="mt-3 flex justify-between text-[0.6rem] text-slate-900">
                  <span>{monthlyRevenue[0].month}</span>
                  <span>{monthlyRevenue[monthlyRevenue.length - 1].month}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-2 text-[0.65rem] text-slate-600 italic">
            * Sales in Sept 25 and Oct 25 were lower due to stockout.
          </div>
        </section>

        {/* Projected revenue */}
        <section
          id="revenue-forecast"
          className="space-y-6 border-b border-slate-200 py-16"
        >
          <Pill>Revenue Forecast</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Projected monthly gross sales over the next 24 months.
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Projection based on an average historical month-to-month growth rate
            of 16.8%, applied to current monthly gross sales.
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-gradient-to-tr from-emerald-50 via-emerald-50 to-white p-5 sm:p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Projected monthly gross sales (USD)
            </p>
            <div className="flex gap-4">
              {/* Y-axis */}
              <div className="flex flex-col justify-between text-[0.65rem] text-slate-500">
                {projectedYTicks
                  .slice()
                  .reverse()
                  .map((t) => (
                    <span key={t}>${Math.round(t / 1000)}k</span>
                  ))}
              </div>

              {/* Chart area */}
              <div className="relative flex-1 h-64">
                {/* Y grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between py-2">
                  {projectedYTicks.map((t) => (
                    <div key={t} className="h-px w-full bg-emerald-100" />
                  ))}
                </div>

                {/* Bars */}
                <div className="relative z-10 flex h-full items-end gap-2 py-2">
                  {projectedRevenue.map((m) => {
                    const heightPct = (m.value / maxProjectedRevenue) * 100;
                    return (
                      <div
                        key={m.month}
                        className="relative flex-1 flex h-full flex-col justify-end text-center text-[0.6rem] text-slate-600 group"
                      >
                        <div
                          className="mx-auto w-full max-w-[20px] rounded-full bg-emerald-500/60"
                          style={{ height: `${heightPct}%`, minHeight: "2px" }}
                        />
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-[0.65rem] text-slate-900 opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap border border-emerald-100 shadow-lg">
                          {`$${m.value.toLocaleString("en-US", {
                            maximumFractionDigits: 0,
                          })}`}
                        </div>
                        <div className="mt-1 truncate">{m.month}</div>
                      </div>
                    );
                  })}
                </div>

                {/* X-axis label */}
                <div className="mt-3 flex justify-between text-[0.6rem] text-slate-900">
                  <span>{projectedRevenue[0].month}</span>
                  <span>
                    {projectedRevenue[projectedRevenue.length - 1].month}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global brand positioning */}
        <section
          id="global-brand"
          className="space-y-8 border-b border-slate-200 py-16"
        >
          <Pill>Positioned to be a Global Sleep Brand</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            A strengthening global presence.
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            RestOrganic has already built a strong foundation for global brand
            leadership with fast-growing reach, credibility and community
            engagement.
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Instagram Followers"
              value="8,000+"
              note="Growing organic following across AU, NZ, CA & US"
            />
            <StatCard
              label="Customers"
              value="11,000+"
              note="Strong word-of-mouth & returning buyers"
            />
            <StatCard
              label="Monthly Social Reach"
              value="719,134"
              note="Monthly social content views last month"
            />
            <StatCard
              label="Global Affiliates"
              value="Multi-region"
              note="Sales affiliates across Australia, New Zealand, Canada & the US"
            />
          </div>
        </section>

        {/* Strategy */}
        <section
          id="strategy"
          className="space-y-8 border-b border-slate-200 py-16"
        >
          <Pill>Go-To-Market & Growth</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Scaling RestOrganic into a global sleep brand.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Performance marketing engine
              </h3>
              <p>
                Double down on profitable Facebook, Google and influencer
                campaigns with disciplined payback periods and creative testing.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Product line expansion
              </h3>
              <p>
                Introduce new pillow profiles and complementary sleep products
                to increase AOV and strengthen brand loyalty.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-sm font-semibold text-slate-900">
                Wholesale & partnerships
              </h3>
              <p>
                Selective retail, clinic and hotel partnerships to build
                awareness while maintaining premium positioning and margin.
              </p>
            </div>
          </div>
        </section>

        {/* Funding */}
        <section
          id="funding"
          className="space-y-8 border-b border-slate-200 py-16"
        >
          <Pill>Funding Ask</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Capital to accelerate a proven engine.
          </h2>

          <div className="grid gap-10 md:grid-cols-2 text-sm text-slate-600">
            {/* LEFT COLUMN — STRATEGIC RATIONALE */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Why Capital Now
              </h3>
              <p>
                RestOrganic has demonstrated strong product-market fit, proven
                unit economics, and consistent revenue growth. Additional
                capital is used to directly enhance margins, unlock scale
                efficiencies, and expand our addressable market.
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Strategic Impact Areas
                </h4>
                <ul className="list-disc space-y-2 pl-4">
                  <li>
                    <strong>Multi-warehouse inventory expansion:</strong> Reduce
                    domestic shipping costs by ~30% across AU, US, and CA — an
                    immediate bottom-line improvement.
                  </li>
                  <li>
                    <strong>Immediate expansion into European market:</strong>{" "}
                    Strong customer demand from Europe, especially UK.
                  </li>
                  <li>
                    <strong>Product line expansion:</strong> Capture more
                    customers, increase AOV, and reduce returns through better
                    profile and firmness matching.
                  </li>
                  <li>
                    <strong>Packaging efficiencies:</strong> Lower unit
                    packaging costs via volume production and economies of
                    scale.
                  </li>
                  <li>
                    <strong>Brand development:</strong> Lower customer
                    acquisition cost by improving brand voice, imagery,
                    packaging, and social content.
                  </li>
                  <li>
                    <strong>Expand into B2B:</strong> Strong demand from home
                    retail stores, chiropractors and wholesalers.
                  </li>
                  <li>
                    <strong>Brick and mortar stores:</strong> Invest in chain of
                    retail stores within Australia, Canada and the US. Immediate
                    and considerable revenue expansion.
                  </li>
                </ul>
              </div>
            </div>

            {/* RIGHT COLUMN — USE OF FUNDS */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Use of Funds
              </h3>
              <ul className="list-disc space-y-2 pl-4">
                <li>
                  40% — Inventory expansion across multiple warehouses globally
                </li>
                <li>20% — Branding, SEO, scaling PPC marketing</li>
                <li>10% — Product development & new product tooling</li>
                <li>
                  10% — Operational efficiency & cost-down initiatives
                  (packaging, logistics software)
                </li>
                <li>
                  10% — Team building (customer service reps, developer, email
                  marketing, in-house content creator)
                </li>
                <li>10% — Investment into opening first retail store</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="space-y-6 py-16">
          <Pill>Next Steps</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Let&apos;s build the future of healthier sleep.
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Please get in touch.
          </p>
          <div className="space-y-2 text-sm text-slate-700">
            <p>
              Founder:{" "}
              <span className="font-semibold">Savinda Weerasinghe</span>
            </p>
            <p>
              Email: <span className="font-mono">savinda664@aol.com</span>
            </p>
            <p>
              Website: <span className="font-mono">www.restorganic.com</span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
