import { useEffect } from "react";

/**
 * Private case studies (Business.isPrivate in the backend).
 *
 * A private case study is published and complete: anyone with its direct link
 * (/business/<slug>/) reads the whole page, signed in or not. Everywhere else
 * it is a teaser. The database views and the similar-brands lists show it
 * BLURRED — the name, its niches and the headline figures in the clear,
 * everything else under the same blur the /report/ page uses, and no link to
 * the page. The home page, the sitemap, search and llms.txt leave it out, and
 * the page itself carries `noindex`.
 *
 * 🚨 Not access control. The slug is guessable from the name and the API
 * serves the detail to anyone who asks; this keeps the page out of the way,
 * not out of reach.
 */

export const isPrivateBusiness = (b: { isPrivate?: boolean | null } | null | undefined) => b?.isPrivate === true;

/** The rows a public surface may list: private case studies removed. */
export const publicOnly = <T extends { isPrivate?: boolean | null }>(rows: T[]): T[] => rows.filter((b) => !isPrivateBusiness(b));

/**
 * A blurred stand-in, unselectable and hidden from screen readers. The text
 * inside is a fixed placeholder, never the real value, so the page source
 * holds nothing that could pass for it. Shared with the /report/ page.
 */
export function Blur({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span data-report-blur aria-hidden="true" className={`select-none ${className}`}>{children}</span>;
}

/** The label a blurred row carries in place of its link. */
export function PrivateBadge() {
  return (
    <span data-private-badge title="A case study researched on request. Only its headline figures are shown here.">
      Private case study
    </span>
  );
}

/** `<meta name="robots" content="noindex">` while `active`, for a page that is
 *  reachable by link but must stay out of search. */
export function useNoindex(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [active]);
}
