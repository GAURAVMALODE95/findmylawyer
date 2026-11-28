"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  Gavel,
  Globe,
  Search,
  UserSearch,
} from "lucide-react";
import { cn } from "@/lib/utils";

const REPOSITORY_TABS = [
  { id: "all", label: "All Repositories", icon: Globe },
  { id: "acts", label: "Laws & Bare Acts", icon: BookOpen },
  { id: "judgments", label: "Judgments & Orders", icon: Gavel },
  { id: "articles", label: "Articles", icon: FileText },
  { id: "lawyers", label: "Lawyers Directory", icon: UserSearch },
] as const;

const SYNTAX_EXAMPLES = [
  '"exact phrase"',
  "title:(Anand Rao)",
  "author:(Chandrachud)",
] as const;

const QUICK_LINKS = [
  { label: "Browse Central Acts", href: "/#bare-acts" },
  { label: "High Courts Precedents", href: "/#jurisdictions" },
  { label: "Recent Judgments", href: "/#judgments" },
  { label: "Citizen Procedure Guides", href: "/guides" },
  { label: "Free Legal Aid (NALSA)", href: "/#legal-aid" },
] as const;

type RepositoryId = (typeof REPOSITORY_TABS)[number]["id"];

export function PortalSearch() {
  const [activeTab, setActiveTab] = useState<RepositoryId>("all");
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    const tabLabel =
      REPOSITORY_TABS.find((tab) => tab.id === activeTab)?.label ??
      "All Repositories";

    if (!trimmed) {
      setFeedback(
        "Enter a statute, section number, citation, or legal topic to search.",
      );
      inputRef.current?.focus();
      return;
    }

    setFeedback(
      `Search indexing for "${trimmed}" in ${tabLabel} is coming in the next phase. Browse the curated statutes, jurisdictions, and guides below in the meantime.`,
    );
  }

  function applySyntax(snippet: string) {
    setQuery(snippet);
    setFeedback(null);
    inputRef.current?.focus();
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center">
      {/* Repository Category Tabs */}
      <div
        role="tablist"
        aria-label="Search repository scope"
        className="mb-3 flex w-full flex-wrap items-center justify-center gap-1 border-b border-border text-[13px]"
      >
        {REPOSITORY_TABS.map(({ id, label, icon: Icon }) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveTab(id);
                setFeedback(null);
              }}
              className={cn(
                "-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-1.5 transition-colors",
                selected
                  ? "border-navy font-semibold text-navy"
                  : "border-transparent text-muted hover:text-navy",
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* High-Priority Single-Input Search Bar */}
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search Indian legal repositories"
        className="flex w-full flex-col gap-2"
      >
        <div className="flex w-full items-stretch rounded-sm border border-border-strong bg-surface shadow-[var(--shadow-card)] transition-all focus-within:border-navy focus-within:ring-1 focus-within:ring-navy">
          <label htmlFor="main-legal-search" className="sr-only">
            Search judgments, acts, sections, or citations
          </label>
          <div className="flex items-center pl-3 text-outline">
            <Search className="h-4 w-4" aria-hidden="true" />
          </div>
          <input
            ref={inputRef}
            id="main-legal-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (feedback) setFeedback(null);
            }}
            placeholder="Search judgments, acts, sections, or citations (e.g. BNSS 187, 2026 INSC 142, cheque bounce)..."
            className="w-full bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-outline focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 bg-navy px-5 text-[13px] font-semibold tracking-wide text-surface transition-colors hover:bg-navy-secondary"
          >
            Search Laws
          </button>
        </div>

        {/* Syntax Hints & Shortcut */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-[11px] text-outline">
          <div className="flex flex-wrap items-center gap-1.5">
            <span>Syntax:</span>
            {SYNTAX_EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => applySyntax(example)}
                className="rounded border border-border/70 bg-navy-soft px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-navy/40 hover:text-navy"
              >
                {example}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-1 text-muted sm:flex">
            <span>Press</span>
            <kbd className="rounded border border-border-strong bg-navy-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-navy">
              /
            </kbd>
            <span>to focus</span>
          </div>
        </div>

        {feedback ? (
          <p
            role="status"
            aria-live="polite"
            className="rounded border border-gold/40 bg-gold-soft px-3 py-2 text-left text-xs text-ink"
          >
            {feedback}
          </p>
        ) : null}

        {/* Direct Navigation Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 pt-1 text-[13px] text-navy">
          {QUICK_LINKS.map((item, idx) => (
            <span key={item.href} className="inline-flex items-center gap-2.5">
              {idx > 0 ? (
                <span className="text-border-strong" aria-hidden="true">
                  |
                </span>
              ) : null}
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </span>
          ))}
        </div>
      </form>
    </div>
  );
}
