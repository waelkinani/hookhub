"use client";

import { useState } from "react";

const Header = () => {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setQuery("");
  };

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-md"
      style={{ borderBottom: "1px solid var(--border)", background: "color-mix(in srgb, var(--background) 85%, transparent)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center gap-4">
        {/* Logo */}
        <a
          href="/"
          aria-label="HookUp home"
          className="flex items-center gap-2 shrink-0 font-bold text-lg tracking-tight"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          <span
            className="flex items-center justify-center w-7 h-7 rounded-lg text-white text-sm font-bold"
            style={{ background: "var(--accent)" }}
          >
            H
          </span>
          HookUp
        </a>

        {/* Search */}
        <div className="flex-1 max-w-md relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"
            aria-hidden="true"
            style={{ color: "var(--slate-light)" }}
          >
            <circle cx="9" cy="9" r="6" />
            <path d="m15 15 3 3" />
          </svg>
          <input
            type="search"
            placeholder="Search hooks…"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            aria-label="Search hooks"
            className="w-full rounded-xl pl-9 pr-4 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            style={{
              background: "var(--light-gray)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            }}
          />
        </div>

        <div className="ml-auto shrink-0">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on GitHub"
            className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-[var(--light-gray)]"
            style={{ color: "var(--slate-light)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
