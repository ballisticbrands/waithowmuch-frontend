import { Link, useNavigate } from "react-router-dom";
import type { BusinessCard } from "@/lib/api";
import { businessPath } from "@/data/site";
import { money, percent, monthLabel, ageLabel } from "@/lib/format";
import { FIXED_COSTS_SHORT, startingCostFigure } from "@/lib/starting-cost";
import { Provenance } from "./Provenance";
import { InfoTip } from "./InfoTip";
import { Blur, PrivateBadge, isPrivateBusiness } from "./Private";

/** What "To start" means, behind the ⓘ on the column heading. */
const TO_START_INFO = [
  "What it would cost to launch your own competitor: the least it takes to put a copy of this business on Amazon and find out whether it sells.",
  "It covers a first order of 50 units (30 of them go to Amazon Vine for the first reviews), made and shipped to Amazon, and the ads that test whether the rest sell. It is an estimate, not what the founders spent.",
  "* A brand-new seller also pays fixed costs once — the seller account, a trademark, samples, photos and packaging. They are not in the figure: a seller who has them already can test without them.",
  "Each business’s “Test it first” section works it out step by step: follow the link under the figure.",
];

/** Column headings for the rows below. Hidden on narrow screens, where the
 *  row folds and each figure carries its own label instead.
 *
 *  The plain headings are aria-hidden, since every row's figure carries its
 *  own label; "To start" is not, because its ⓘ is a real button and a focusable
 *  control must not sit inside an aria-hidden subtree. */
export function IdeaRowHead() {
  return (
    <div data-row-head>
      <span aria-hidden="true" />
      <span aria-hidden="true">Business</span>
      <span aria-hidden="true">Profit / mo</span>
      <span aria-hidden="true">Margin</span>
      <span data-row-head-info>
        To launch your own <InfoTip label="To launch your own" paragraphs={TO_START_INFO} />
      </span>
      <span aria-hidden="true">Age</span>
    </div>
  );
}

/**
 * A private case study's row: the name, its niches and the headline figures
 * (profit, margin, revenue) in the clear; the headline copy, logo, "to launch"
 * figure and age blurred; and no link — the page is reachable by its direct
 * link only (components/Private.tsx). Placeholders sit under the blur, never
 * the real values.
 */
function PrivateIdeaRow({ business: b }: { business: BusinessCard }) {
  return (
    <div data-row data-private-row aria-label={`${b.name}, a private case study`}>
      <Blur><div data-row-logo data-fallback>W</div></Blur>

      <div style={{ minWidth: 0 }}>
        <div data-row-name>{b.name}</div>
        <div data-row-subtitle><Blur>How this brand makes its money, in one line of researched copy</Blur></div>
        <div data-row-provenance>
          <PrivateBadge />
          {b.latestPeriod && <span data-row-asof>as of {monthLabel(b.latestPeriod)}</span>}
        </div>
        {b.categories.length > 0 && (
          <div data-row-tags>
            {b.categories.slice(0, 3).map((c) => <span data-tag key={c.slug}>{c.name}</span>)}
          </div>
        )}
      </div>

      <div data-row-stats>
        <dl data-row-stat>
          <dt>Profit / mo</dt>
          <dd data-figure>{money(b.latestMonthlyProfit, b.currency)}</dd>
        </dl>
        <dl data-row-stat>
          <dt>Margin</dt>
          <dd data-figure>{percent(b.latestMarginPct)}</dd>
          {b.latestMonthlyRevenue != null && (
            <dd data-row-sub data-figure>{money(b.latestMonthlyRevenue, b.currency)} revenue</dd>
          )}
        </dl>
        <dl data-row-stat>
          <dt>To launch your own</dt>
          <dd data-figure><Blur>$8,888</Blur></dd>
        </dl>
        <dl data-row-stat>
          <dt>Age</dt>
          <dd data-figure><Blur>8 years</Blur></dd>
        </dl>
      </div>
    </div>
  );
}

export function IdeaRow({ business: b }: { business: BusinessCard }) {
  if (isPrivateBusiness(b)) return <PrivateIdeaRow business={b} />;
  return <PublicIdeaRow business={b} />;
}

function PublicIdeaRow({ business: b }: { business: BusinessCard }) {
  const navigate = useNavigate();
  const toStart = startingCostFigure(b);
  /* 🚨 Not a <Link>: the whole row already is one, and an <a> inside an <a> is
     invalid HTML that browsers repair by splitting the row apart. A click
     target that cancels the row's navigation and makes its own does the job,
     with role="link" and Enter so it still reads and works as a link. */
  const howItWorks = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`${businessPath(b.slug)}to-start/`);
  };
  return (
    <Link data-row to={businessPath(b.slug)}>
      {b.logoUrl ? (
        <img data-row-logo src={b.logoUrl} alt="" loading="lazy" width={44} height={44} />
      ) : (
        // alt="" and aria-hidden: the business name is right beside it, so
        // announcing an initial would just be noise.
        <div data-row-logo data-fallback aria-hidden="true">{b.name.charAt(0).toUpperCase()}</div>
      )}

      <div style={{ minWidth: 0 }}>
        {/* The researched headline is the row's title; the business name
            leads the line beneath it, followed by the headline's subtitle
            (or the tagline, for a business without researched copy yet). A
            business without a headline keeps its name as the title. */}
        <div data-row-name>{b.title || b.name}</div>
        {b.title ? (
          /* The brand name leads, set apart from the subtitle by weight and an
             em dash — it used to be one grey run joined by a small "·", and the
             name was easy to miss. */
          <div data-row-subtitle>
            <span data-row-brand>{b.name}</span>
            {(b.subtitle || b.tagline) && <> — {b.subtitle || b.tagline}</>}
          </div>
        ) : (
          (b.subtitle || b.tagline) && <div data-row-subtitle>{b.subtitle || b.tagline}</div>
        )}

        {/* Where the figures came from, and what month they were true of.
            A business row is DYNAMIC — `latestMonthlyRevenue` is rewritten on
            every metric refresh — so an undated number quietly claims to be
            current forever. Saying the month is what makes a moving figure an
            honest one, and it is the half of `researchMethod` a reader can
            actually act on. */}
        <div data-row-provenance>
          <Provenance method={b.researchMethod} />
          {b.latestPeriod && <span data-row-asof>as of {monthLabel(b.latestPeriod)}</span>}
        </div>

        {b.categories.length > 0 && (
          <div data-row-tags>
            {b.categories.slice(0, 3).map((c) => <span data-tag key={c.slug}>{c.name}</span>)}
          </div>
        )}
      </div>

      {/* display is set in CSS, not inline: the narrow-screen rule has to be
          able to override it, and an inline style always wins over a media query. */}
      <div data-row-stats>
        <dl data-row-stat>
          <dt>Profit / mo</dt>
          <dd data-figure>{money(b.latestMonthlyProfit, b.currency)}</dd>
        </dl>
        <dl data-row-stat>
          <dt>Margin</dt>
          <dd data-figure>{percent(b.latestMarginPct)}</dd>
          {b.latestMonthlyRevenue != null && (
            <dd data-row-sub data-figure>{money(b.latestMonthlyRevenue, b.currency)} revenue</dd>
          )}
        </dl>
        <dl data-row-stat>
          <dt>To launch your own</dt>
          <dd data-figure>
            {money(toStart, b.currency)}
            {toStart !== null && <sup data-asterisk="">*</sup>}
          </dd>
          {toStart !== null && <dd data-row-sub data-fixed-costs="">* {FIXED_COSTS_SHORT}</dd>}
          {toStart !== null && (
            <dd data-row-sub>
              <span
                role="link"
                tabIndex={0}
                data-row-link
                onClick={howItWorks}
                onKeyDown={(e) => {
                  if (e.key === "Enter") howItWorks(e);
                }}
              >
                How it’s worked out
              </span>
            </dd>
          )}
        </dl>
        <dl data-row-stat>
          <dt>Age</dt>
          <dd data-figure>{ageLabel(b.establishedAt)}</dd>
        </dl>
      </div>
    </Link>
  );
}
