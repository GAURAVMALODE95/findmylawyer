"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { LANGUAGES, type NavItem } from "@/config/navigation";

type MobileNavigationProps = {
  items: NavItem[];
};

export function MobileNavigation({ items }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-9 w-9 items-center justify-center rounded border border-border bg-surface text-navy transition-colors hover:bg-navy-soft"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-border bg-surface shadow-sm"
        >
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <ul className="flex flex-col gap-0.5">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-navy-soft hover:text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
              <div className="flex items-center gap-2 font-mono text-muted">
                {LANGUAGES.map((lang, idx) => (
                  <span key={lang.code} className="inline-flex items-center gap-2">
                    {idx > 0 ? (
                      <span className="text-border-strong" aria-hidden="true">
                        |
                      </span>
                    ) : null}
                    <span
                      className={
                        lang.active ? "font-semibold text-navy" : "text-muted"
                      }
                    >
                      {lang.label}
                    </span>
                  </span>
                ))}
              </div>
              <Link
                href="/#advocates"
                onClick={() => setOpen(false)}
                className="font-semibold text-navy hover:underline"
              >
                Advocate Portal
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
