export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#d97757] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-[var(--foreground)]">HookHub</span>
            </div>
            <p className="text-sm text-[var(--slate-light)] leading-relaxed">
              Discover and share community-driven hooks for Claude Code. Enhance your AI-powered development workflow.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="https://docs.anthropic.com/en/docs/claude-code/hooks" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Documentation</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Getting Started</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Hook Examples</a></li>
              <li><a href="https://github.com/hesreallyhim/awesome-claude-code" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Awesome Claude Code</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">Community</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Contribute</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Submit a Hook</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Discussions</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Showcase</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="https://www.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">About Anthropic</a></li>
              <li><a href="https://www.anthropic.com/claude" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Claude</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-[var(--slate-light)] hover:text-[#d97757] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--slate-light)]">
              Built with{" "}
              <svg className="inline w-4 h-4 text-[#d97757] mx-0.5 -mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              {" "}for the Claude Code community
            </p>
            <p className="text-xs text-[var(--slate-light)]">
              &copy; {new Date().getFullYear()} HookHub. Made with Claude Code.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
