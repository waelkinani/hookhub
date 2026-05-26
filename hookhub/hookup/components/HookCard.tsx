"use client";

import { Hook, HookCategory } from "../types/hook";

const categoryStyles: Record<string, { bg: string; text: string }> = {
  MONITORING:   { bg: "bg-blue-100 dark:bg-blue-900/30",   text: "text-blue-700 dark:text-blue-300" },
  SECURITY:     { bg: "bg-red-100 dark:bg-red-900/30",     text: "text-red-700 dark:text-red-300" },
  WORKFLOW:     { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-300" },
  TESTING:      { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-300" },
  INTEGRATION:  { bg: "bg-orange-100 dark:bg-orange-900/30", text: "text-orange-700 dark:text-orange-300" },
  UTILITY:      { bg: "bg-slate-100 dark:bg-slate-800/50", text: "text-slate-700 dark:text-slate-300" },
  LEARNING:     { bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-700 dark:text-yellow-300" },
  TEAM:         { bg: "bg-teal-100 dark:bg-teal-900/30",   text: "text-teal-700 dark:text-teal-300" },
};

const languageDots: Record<string, string> = {
  Python:     "bg-blue-500",
  TypeScript: "bg-sky-400",
  JavaScript: "bg-yellow-400",
  PHP:        "bg-indigo-400",
  Shell:      "bg-green-500",
  Go:         "bg-cyan-400",
  Rust:       "bg-orange-500",
};

interface HookCardProps {
  hook: Hook;
  className?: string;
}

const HookCard = ({ hook, className = "" }: HookCardProps) => {
  const style = categoryStyles[hook.category] ?? { bg: "bg-slate-100", text: "text-slate-700" };
  const dotColor = languageDots[hook.language] ?? "bg-slate-400";

  const handleGitHubClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      window.open(hook.githubUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      role="article"
      tabIndex={0}
      aria-label={`${hook.name} by ${hook.author}`}
      onKeyDown={handleKeyDown}
      className={`group relative flex flex-col gap-3 rounded-2xl border p-5 transition-all duration-200 cursor-pointer
        hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2
        ${className}`}
      style={{ borderColor: "var(--border)", background: "var(--background)" }}
    >
      {hook.featured && (
        <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--accent)] text-white">
          Featured
        </span>
      )}

      {/* Category badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${style.bg} ${style.text}`}>
          {HookCategory[hook.category as keyof typeof HookCategory] ?? hook.category}
        </span>
      </div>

      {/* Name & description */}
      <div>
        <h3 className="font-semibold text-base leading-snug mb-1" style={{ fontFamily: "var(--font-poppins)" }}>
          {hook.name}
        </h3>
        <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: "var(--slate-light)" }}>
          {hook.description}
        </p>
      </div>

      {/* Hook type tags */}
      <div className="flex flex-wrap gap-1.5">
        {hook.hookTypes.map((ht) => (
          <span
            key={ht}
            className="text-xs px-2 py-0.5 rounded border font-mono"
            style={{ borderColor: "var(--border)", color: "var(--slate-light)" }}
          >
            {ht}
          </span>
        ))}
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between mt-auto pt-2" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="flex items-center gap-3 text-xs" style={{ color: "var(--slate-light)" }}>
          {/* Language */}
          <span className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${dotColor}`} />
            {hook.language}
          </span>
          {/* Author */}
          <span>@{hook.author}</span>
          {/* Stars */}
          {hook.stars !== undefined && (
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.872 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
              </svg>
              {hook.stars.toLocaleString()}
            </span>
          )}
        </div>

        <a
          href={hook.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${hook.name} on GitHub`}
          onClick={handleGitHubClick}
          className="flex items-center gap-1 text-xs font-semibold transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--slate-light)" }}
        >
          GitHub
          <svg
            className="transition-transform group-hover:translate-x-0.5"
            width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default HookCard;
