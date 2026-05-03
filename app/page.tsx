export default function Home() {
  const faqs = [
    {
      q: "What does the tool actually scan?",
      a: "It crawls your website pages using a headless browser, detects every cookie set (first-party and third-party), and checks each one against GDPR requirements like consent, purpose disclosure, and retention period."
    },
    {
      q: "Do I need technical knowledge to use it?",
      a: "No. Just enter your website URL, and the tool handles the rest. You receive a plain-English report with a compliance score and a list of violations to fix."
    },
    {
      q: "What happens if I cancel my subscription?",
      a: "You keep access until the end of your billing period. After that, your scans and reports are retained for 30 days so you can export them before they are removed."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Audit Your Website Cookies for{" "}
          <span className="text-[#58a6ff]">GDPR Compliance</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Automatically crawl your site, detect every cookie, and get a detailed compliance report with actionable violation alerts — in minutes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-4 rounded-lg text-base transition-colors"
        >
          Start Auditing — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for the free trial. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "🔍", title: "Deep Cookie Scan", desc: "Headless browser crawl detects all first- and third-party cookies across every page." },
            { icon: "📋", title: "Compliance Report", desc: "Instant PDF and dashboard report with a GDPR compliance score and violation list." },
            { icon: "🚨", title: "Violation Alerts", desc: "Get notified when new non-compliant cookies appear after site updates." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited website scans",
              "Full cookie detection (1st & 3rd party)",
              "GDPR compliance score & report",
              "Violation alerts via email",
              "PDF export of all reports",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} GDPR Cookie Audit Tool. All rights reserved.
      </footer>
    </main>
  );
}
