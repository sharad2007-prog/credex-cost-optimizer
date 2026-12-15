
export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D12] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Token<span className="text-emerald-400">Wise</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="#how-it-works" className="hover:text-white">
            How it works
          </a>
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#about" className="hover:text-white">
            About
          </a>
        </div>

        <a
          href="/analyzer"
          className="rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-black hover:bg-emerald-300"
        >
          Get started →
        </a>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-28 text-center">
        <div className="mb-8 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
          ✦ Intelligent LLM Cost Optimization
        </div>

        <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Stop overpaying
          <br />
          for <span className="text-emerald-400">AI APIs.</span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
          Discover cheaper AI models, optimize token usage, and
          reduce your LLM API spending without compromising quality.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="/analyzer"
            className="rounded-lg bg-emerald-400 px-8 py-4 font-semibold text-black hover:bg-emerald-300"
          >
            Analyze my AI spending →
          </a>

          <a
            href="#features"
            className="rounded-lg border border-gray-700 px-8 py-4 font-semibold hover:bg-white/5"
          >
            Explore features
          </a>
        </div>

        <p className="mt-5 text-sm text-gray-500">
          No credit card required · Transparent cost analysis
        </p>
      </section>

      {/* Dashboard Preview */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-2xl border border-gray-800 bg-[#101820] p-6 shadow-2xl md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">
                Optimization overview
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                Your AI spending
              </h3>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-2 text-xs text-emerald-400">
              Sample data
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-gray-800 bg-[#080D12] p-5">
              <p className="text-sm text-gray-400">Current monthly cost</p>
              <p className="mt-3 text-3xl font-bold">$2,000</p>
            </div>

            <div className="rounded-xl border border-gray-800 bg-[#080D12] p-5">
              <p className="text-sm text-gray-400">Optimized monthly cost</p>
              <p className="mt-3 text-3xl font-bold">$760</p>
            </div>

            <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-5">
              <p className="text-sm text-gray-400">Potential savings</p>
              <p className="mt-3 text-3xl font-bold text-emerald-400">
                $1,240
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs text-gray-500">
            Illustrative figures for design purposes only.
            Actual savings depend on workload and model pricing.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold">
          Smarter AI spending starts here.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "📊",
              title: "Cost Analysis",
              description: "Understand where your AI API budget goes.",
            },
            {
              icon: "⚡",
              title: "Smart Optimization",
              description: "Discover cheaper models and optimization opportunities.",
            },
            {
              icon: "📈",
              title: "Savings Reports",
              description: "Track potential monthly and annual savings.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-800 bg-[#101820] p-7"
            >
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="mt-5 text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="how-it-works" className="px-6 py-24 text-center">
        <h2 className="text-4xl font-bold">
          Ready to optimize your AI costs?
        </h2>
        <p className="mt-5 text-gray-400">
          Analyze your workload and discover potential savings.
        </p>

        <a
          href="/analyzer"
          className="mt-8 inline-block rounded-lg bg-emerald-400 px-8 py-4 font-semibold text-black hover:bg-emerald-300"
        >
          Start analyzing your AI workload →
        </a>
      </section>

      {/* Footer */}
      <footer
        id="about"
        className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500"
      >
        © 2026 TokenWise. Built for smarter AI economics.
      </footer>
    </main>
  );
}
