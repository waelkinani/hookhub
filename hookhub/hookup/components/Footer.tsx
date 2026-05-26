const Footer = () => (
  <footer
    className="mt-auto py-10"
    style={{ borderTop: "1px solid var(--border)" }}
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm" style={{ color: "var(--slate-light)" }}>
      <div className="flex items-center gap-2">
        <span
          className="flex items-center justify-center w-5 h-5 rounded text-white text-xs font-bold"
          style={{ background: "var(--accent)" }}
        >
          H
        </span>
        <span className="font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-poppins)" }}>HookUp</span>
        <span>— Discover Claude Code hooks</span>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="https://docs.anthropic.com/en/docs/claude-code/hooks"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline transition-colors"
        >
          Docs
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline transition-colors"
        >
          GitHub
        </a>
        <span style={{ color: "var(--border)" }}>·</span>
        <span>Powered by Anthropic</span>
      </div>
    </div>
  </footer>
);

export default Footer;
