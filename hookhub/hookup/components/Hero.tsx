const Hero = () => (
  <section className="relative overflow-hidden py-24 lg:py-32" aria-labelledby="hero-heading">
    {/* Background decoration */}
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-40 -right-40 h-96 w-96 rounded-full blur-3xl opacity-20"
        style={{ background: "var(--accent)" }}
      />
      <div
        className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full blur-3xl opacity-15"
        style={{ background: "var(--accent-blue)" }}
      />
    </div>

    <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
        {/* Content */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Badge */}
          <div className="animate-fade-in flex items-center gap-2 w-fit">
            <span
              className="flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
              style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)", color: "var(--accent)" }}
            >
              <span className="animate-pulse-slow w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
              Open Source Claude Code Hooks
            </span>
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="animate-slide-up text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Discover &amp; Use{" "}
            <span style={{ color: "var(--accent)" }}>Claude Code</span>
            <br />Hooks
          </h1>

          {/* Description */}
          <p
            className="animate-slide-up animation-delay-200 text-lg lg:text-xl max-w-xl leading-relaxed"
            style={{ color: "var(--slate-light)" }}
          >
            Browse community-built hooks that extend and automate your Claude Code workflows — all open source, all on GitHub.
          </p>

          {/* CTA */}
          <div className="animate-slide-up animation-delay-400 flex flex-wrap gap-3">
            <a
              href="#hooks"
              className="flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ background: "var(--accent)" }}
            >
              Browse Hooks
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a
              href="https://docs.anthropic.com/en/docs/claude-code/hooks"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold transition-all hover:scale-105"
              style={{ border: "1px solid var(--border)", color: "var(--foreground)" }}
            >
              Hook Docs ↗
            </a>
          </div>

          {/* Stats */}
          <div
            className="animate-slide-up animation-delay-600 flex flex-wrap gap-8 pt-6"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {[
              { value: "12+",  label: "Hooks" },
              { value: "8",    label: "Categories" },
              { value: "5",    label: "Languages" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-poppins)" }}>{value}</div>
                <div className="text-sm" style={{ color: "var(--slate-light)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual — desktop only */}
        <div className="hidden lg:flex flex-col items-center justify-center gap-4 shrink-0 w-72 animate-float" aria-hidden="true">
          <div
            className="w-64 h-64 rounded-3xl flex items-center justify-center"
            style={{ background: "color-mix(in srgb, var(--accent) 10%, var(--background))", border: "1px dashed var(--border)" }}
          >
            <div
              className="w-28 h-28 rounded-2xl flex items-center justify-center text-5xl shadow-lg"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              🪝
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
