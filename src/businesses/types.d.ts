/** A metric key on the Business record that a `stat` block may reference. */
export type MetricKey =
  | "latestMonthlyRevenue"
  | "latestMonthlyProfit"
  | "latestMarginPct"
  | "startingCost";

/** A label/value pair in a `facts` block or the additional-metrics grid.
 *  `info` is a key into src/data/metric-info.ts — the ⓘ copy. */
export type Fact = {
  label: string;
  value: string;
  note?: string;
  info?: string;
  /** Paragraphs added under the shared `info` copy — this business's own
   *  working for the figure. */
  infoExtra?: string[];
  /** Path to a page explaining this attribute in full, linked from the ⓘ.
   *  For the attributes whose value is one phrase from a fixed list — the
   *  list itself is the definition, and it does not fit in a tooltip. */
  learnMore?: string;
  /** Span two columns of the grid — for a value that is a path or a phrase
   *  rather than a figure, and wraps to four lines in one column. */
  wide?: boolean;
  /** The value is words rather than a quantity. See MetricCell. */
  text?: boolean;
};

export type Block =
  /**
   * Starts a named section, and IS its heading — so a section that exists in
   * the table of contents always exists on the page under the same words.
   * Two sources of truth for that pairing is how a nav comes to list a
   * section the page does not have.
   */
  | {
      type: "section";
      id: string;
      title: string;
      /**
       * Which run of sections this belongs to — "What it earns", "Who and
       * when". The table of contents renders it as SPACE, not as a heading:
       * three of the five groups hold a single section, so headings would add
       * a line per group to say what a gap says for nothing, and half of them
       * would be text that does not navigate. The grouping earns its keep by
       * fixing the ORDER; it does not need a label on screen.
       */
      group?: string;
      /**
       * The one exception to the rule above: this group's name IS shown — as a
       * rule and a label in the table of contents and an eyebrow over the
       * heading — and the run is listed last, after Links & sources. Every
       * other section is a reading of THEIR business; a labelled run speaks to
       * the reader about THEIR OWN ("Build your own"), and that change of
       * address is what a gap cannot say. Every section of the run sets it.
       */
      labelled?: true;
      /**
       * Print the profile's date stamp under this section's heading — "Read
       * Sep 2026. Figures here are a reading taken then, not a live feed." The
       * date is always the business's snapshotMonth from the database, the same
       * one the headline carries (lib/reading.ts), so a section cannot state a
       * date of its own. Set it on sections whose facts are readings.
       */
      asOf?: true;
    }
  /** A label/value grid — the operator block, and anything else shaped like it. */
  | { type: "facts"; items: Fact[] }
  | { type: "heading"; text: string }
  /** A single line at the top of a section: what happened, for a reader who
   *  will not read the four paragraphs under it. */
  | { type: "lede"; text: string }
  /** The valuation cards. The figures come from the metric series and
   *  `profile.valuation`, never from the block. */
  | { type: "valuation" }
  /** The selling-method matrix. Like `valuation`, the block carries NO data:
   *  it renders `profile.selling` against the shared taxonomy, so the answers
   *  stay in one aggregable field rather than in page content. A chart across
   *  every business has to read a field; it cannot read a block. */
  | { type: "selling" }
  /** Every factor that moved the multiple, in two columns, with the model's
   *  own explanation behind each ⓘ. Renders nothing unless the profile wires
   *  up `valuation.inputs` — there is no breakdown for a typed multiple. */
  | { type: "valuation-board"; note?: string }
  /**
   * The unit economics, as a waterfall from revenue down to margin.
   *
   * 🚨 The margin is NOT stored. It is 100% less the lines, computed at render
   * — so a corrected cost line moves the answer instead of leaving a total
   * that no longer adds up.
   */
  /**
   * The launch-cost estimate, opened up: its three parts, the arithmetic behind
   * the ad budget, setup line by line, and the date each input was read.
   *
   * Carries NO data of its own. Everything is read from the business's published
   * `startingCostEstimate`, so a re-priced estimate updates the page and no
   * authored prose can contradict the figure beside it. Renders a plain note
   * when a business has no estimate, which §3a treats as a legitimate state.
   */
  | {
      type: "starting-cost";
      /**
       * One tab per product, for a brand whose margin breakdown is split by
       * product — the same ids as the `product-margins` tabs, so each tab's
       * links land on its own product's tables. Each reads the published
       * estimate for that product (`productStartingCosts`); still no figures
       * here. Omit for a business priced as a whole.
       */
      products?: Array<{ id: string; label: string }>;
    }
  /**
   * The same launch priced on smaller searches — what it costs to find out
   * whether the products sell, rather than to hold the biggest search. Data is
   * the generated `<slug>.validation.mjs`; the component compares it with the
   * published estimate when the API serves one.
   */
  | {
      type: "validation-launch";
      /** Where the "First order" row links for each product's landed cost.
       *  Default: the Margin breakdown's #landed-cost (its product tab when
       *  split). A string for every product, or one per product id. */
      landedHref?: string | Record<string, string>;
    }
  /** The same test, explained, in the Advertising section's strategy container.
   *  Reading width, so it is not a wide exhibit like the block above. */
  | { type: "validation-strategy" }
  | {
      type: "margin";
      /** What one order is worth, so each line can also be shown in money. */
      basis: { label: string; value: number };
      lines: Array<{
        label: string;
        /** A stable handle for a line another part of the page needs to read
         *  — the additional-metrics grid derives COGS from `cogs` rather than
         *  carrying its own copy of the percentage. Matching on `label` would
         *  work until somebody rewords a row. */
        key?: string;
        /**
         * The exact per-unit cost, when one was computed rather than estimated
         * as a share of the sale.
         *
         * 🚨 PREFER THIS over deriving money from `pct`. Cost of goods is worked
         * out in dollars — $1.78 to make plus $2.14 to ship — and rendering
         * (pct/100) × basis printed $3.89 against a landed-cost table that said
         * $3.92, a three-cent hole with nothing to explain it. `pct` stays,
         * because the profit series is built from percentages, and it must equal
         * `amount / basis.value`.
         */
        amount?: number;
        /** Negative: a share of revenue this line takes. */
        pct: number;
        detail?: string;
        /** Marks the line that decides the answer. */
        emphasis?: boolean;
        /** Where to read more under the line — Amazon's own fee pages, or
         *  another part of this profile. A path or `#id` stays in the tab;
         *  anything else opens a new one. */
        links?: Array<{ label: string; href: string }>;
        /** The /business2/ prototype's one-liner for this line, shown in place
         *  of `detail` (and `links`, when given). The case study ignores it. */
        short?: { detail: string; links?: Array<{ label: string; href: string }>; bold?: string };
        /** A phrase inside `detail` to set in bold — its first occurrence. */
        bold?: string;
      }>;
      /** The margin row's own note. */
      note?: string;
    }
  /**
   * The margin breakdown, one tab per main product, for a brand whose sales
   * are split across products with different economics — a $229 set and a $45
   * mat share no cost line worth averaging.
   *
   * 🚨 WHICH PRODUCTS: rank the products (every variation of one product counts
   * as that product) by revenue in the snapshot month, and take them in order
   * until they cover at least 80% of it. One product reaching 80% means no
   * tabs — the plain `margin` block instead.
   *
   * Each product carries its own full breakdown as ordinary blocks: its COGS
   * table (same columns as every profile), its `margin` block, any prose.
   * The `blended` entry, when present, is the whole brand at the month's mix —
   * the margin the profit series is built from, and the one the overview's
   * COGS cell and check-profile read.
   */
  | {
      type: "product-margins";
      /** The month the shares were read from — the snapshot month, "2026-09". */
      period: string;
      /** A catalogue brand's N best sellers as an overview, instead of the
       *  products reaching 80% (build-ecom-biz-page §2, owner's call
       *  2026-10-12). The tab bar says so. */
      heroes?: number;
      products: Array<{
        /** Stable, url-safe: also prefixes the anchors inside the tab. */
        id: string;
        label: string;
        /** Share of the period's revenue, shown on the tab. Absent on `blended`. */
        sharePct?: number;
        blended?: boolean;
        blocks: Block[];
      }>;
    }
  /**
   * Per-product content behind the same tab bar as `product-margins`, for
   * anything that is NOT a full margin breakdown — a product's supplier quotes
   * when the margin itself is not split by product (KALOTOYS: the founders'
   * margin leads, the Alibaba quotes are a per-product comparison). 🚨 Two or
   * more supplier tables on a profile always go behind tabs, one per product
   * (build-ecom-biz-page §2, check-profile.mjs).
   */
  | {
      type: "product-tabs";
      products: Array<{
        /** Stable, url-safe: `?product=<id>` opens this tab. */
        id: string;
        label: string;
        /** Share of the snapshot month's revenue, shown on the tab. */
        sharePct?: number;
        blocks: Block[];
      }>;
    }
  /**
   * A claimed cost-of-goods share against factory quotes for the same
   * products: a hero pair with a computed verdict, then a dot per product on
   * the claim's reference line (components/CostAgreement.tsx). For a profile
   * whose margin rests on an owner's own figure (KALOTOYS' founders) — the
   * exhibit that tells a reader whether that figure holds up.
   */
  | {
      type: "cost-agreement";
      claim: { label: string; pct: number; source: string };
      quote: { label: string; pct: number; source: string };
      /** One line under the verdict, saying what the agreement means. */
      verdictNote: string;
      ariaLabel: string;
      products: Array<{
        label: string;
        price: number;
        claimUsd: number;
        makeUsd: number;
        makePct: number;
        landedUsd: number;
        landedPct: number;
      }>;
      note?: string;
    }
  /** A plain table — supplier quotes, and anything else with columns. */
  | {
      type: "table";
      /** An anchor on the table, so a margin line can point back at it. */
      id?: string;
      caption?: string;
      /** Where every row was read, shown under the caption with that source's
       *  logo — "Powered by alibaba.com". A key into SOURCES in
       *  MarginBreakdown.tsx, not a URL, so the mark stays site chrome in
       *  /public rather than an image each profile carries. */
      attribution?: "alibaba" | "freightos";
      /** Zero-based indexes of columns holding SENTENCES rather than figures —
       *  they read left, while everything else stays right-aligned like a
       *  figures table. Declared, not guessed: the COGS table's last column is
       *  a price and must stay right, the shipping table's is prose. */
      noteColumns?: number[];
      columns: string[];
      rows: string[][];
      /** Show only the first N rows, with a button for the rest — a keyword
       *  list worth fifty rows whose point is made by its first ten. Every row
       *  is still in the prerendered HTML; the rest are hidden, not missing. */
      visibleRows?: number;
      note?: string;
    }
  /**
   * A list of channels: a name, the one figure that describes it, and the
   * paragraph saying what that figure is. Advertising spend by channel, the
   * off-marketplace presences, the best-seller positions.
   *
   * 🚨 `value` and `counted` are two fields rather than one because they are
   * two different kinds of number. `value` is the headline — often modelled,
   * because nobody publishes a competitor's ad bill. `counted` is the part
   * somebody actually measured and published. Sharing a line would let a
   * computed figure borrow the authority of a counted one.
   */
  | {
      type: "channels";
      caption?: string;
      items: Array<{
        label: string;
        /** Links the label out to the thing the row describes. */
        href?: string;
        /** The headline figure. Omit and the row is a name and a paragraph. */
        value?: string;
        /** What is genuinely published about this channel, beside what is not. */
        counted?: string;
        note?: string;
        /** The row carrying the finding, tinted like the emphasised margin line. */
        flag?: boolean;
      }>;
      note?: string;
    }
  /** Revenue by product — the bars and the table under them. */
  | {
      type: "breakdown";
      /** Sentence above the bars. */
      intro?: string;
      /** Marketplace host the ASINs belong to, for the links out of the table.
       *  Defaults to amazon.com — set it on a profile selling somewhere else,
       *  because /dp/<asin> resolves on the WRONG marketplace rather than
       *  failing, and a link that silently lands on the US listing for a UK
       *  business is worse than no link. */
      marketplace?: string;
      items: Array<{
        name: string;
        asin?: string;
        listed?: string;
        /** Units a month. Rendered as a band ("8,000+") because that is what
         *  the marketplace badge actually says. */
        sold?: number;
        price?: number;
        revenue: number;
        /** The listing's own photo, as its URL in our bucket — never a /public
         *  path, never the marketplace's CDN.
         *
         *  🚨 Carries an argument, not decoration. This block's whole claim is
         *  that the catalogue is ONE object re-cut for a different target each
         *  time, and nine near-identical boxes show that at a glance where nine
         *  product names read as a range. A row without one still renders — the
         *  cell is then empty rather than a broken frame. */
        image?: string;
      }>;
      note?: string;
    }
  /**
   * Amazon revenue by marketplace — one ring and its legend.
   *
   * 🚨 `share` is percent of the snapshot month's Amazon revenue, and the
   * legend's money is that share of `latestMonthlyRevenue`. So the series must
   * be Amazon revenue alone: on a profile whose series also counts Shopify,
   * every marketplace would print inflated by it.
   *
   * A marketplace that was checked and sells nothing stays in at `share: 0`,
   * with a `note` saying what was found — a legend row, never a slice. Shares
   * sum to 100, and the largest is valuation `topMarketplaceSharePct` (RULE 2);
   * check-profile.mjs asserts both.
   */
  | {
      type: "marketplaces";
      title: string;
      intro?: string;
      items: Array<{
        label: string;
        /** The ring's centre label, "US" — the full name does not fit in the hole. */
        short: string;
        share: number;
        note?: string;
      }>;
      note?: string;
    }
  /**
   * A photograph, at the reading measure.
   *
   * 🚨 `alt` is REQUIRED, and not for compliance. scripts/postbuild-spa-routes
   * flattens the profile to static HTML for crawlers, where the alt text is
   * the only part of this block that survives — an empty one ships them a
   * blank. Describe what the picture shows, not that it is a picture.
   */
  | {
      type: "image";
      /** Its URL in our bucket — not a /public path, and not a third-party
       *  host, which can re-crop or drop an asset without warning while the
       *  page has no way to notice. */
      src: string;
      alt: string;
      /** Printed under the image, in the muted ink the table notes use. */
      caption?: string;
      /** Render width in px. Defaults to the full reading measure; set it
       *  smaller for an object that does not earn the width. */
      width?: number;
    }
  /**
   * Photographs side by side under one caption — for a pair that says more
   * together than either does alone. Same hosting rule as `image`: our bucket,
   * never a /public path or a third-party URL that can be re-cropped or
   * dropped without the page noticing.
   */
  | {
      type: "images";
      items: Array<{ src: string; alt: string }>;
      caption?: string;
    }
  | { type: "prose"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "callout"; text: string }
  /**
   * The Advertising section's opening card: the strategy the ads add up to,
   * named in a few words ("Brand defence") and backed by three or four points.
   * `label` is amazon-adspend-spy's `strategy.label`, so two profiles with the
   * same footprint get the same name; the points are authored from
   * adspend.json's figures and say what was measured and what was modelled.
   */
  | { type: "strategy"; label: string; points: string[] }
  /** Renders a figure pulled from the DB — never a hardcoded number. */
  | { type: "stat"; metric: MetricKey; label: string }
  /** Renders the monthly series from the DB. */
  | { type: "chart" }
  /**
   * The business's own links — store, site, socials — as the same chips the
   * overview leads with, pulled from the DB record rather than authored.
   *
   * 🚨 Deliberately repeatable. The overview renders this row too, and that
   * is not a duplication to clean up: a section page is a page in its own
   * right, and on a split profile the reader on Socials and traffic may
   * never have seen the overview. The alternative is a page that discusses
   * a TikTok audience at length and makes the reader navigate away to find
   * the account.
   */
  | { type: "links" }
  | {
      type: "timeline";
      items: Array<{
        when: string;
        what: string;
        /** Which strand of the story this belongs to — AMAZON, BRAND, WEB. */
        tag?: string;
        /** The paragraph under the headline. */
        detail?: string;
      }>;
    };

export type Profile = {
  /** Rendered under the name, above the figures. */
  intro?: string;
  /**
   * What the "Monthly performance" card shows. Omitted or "latest": the
   * Business row's latest published month (the default, see TopMetrics).
   * "ttm-average": the average of the last 12 months of the metric series,
   * with the margin taken on the 12-month totals. Falls back to "latest" when
   * the series has fewer than 12 months with both revenue and profit.
   */
  monthlyPerformance?: "latest" | "ttm-average";
  /**
   * What the profile adds to the headline — the image, and nothing else.
   *
   * 🚨 The headline COPY is not authored here. Its title, subtitle and
   * snapshotMonth are columns on the Business row (seeded from
   * waithowmuch-research research/<slug>/headline.json after review), and the
   * page, the prerender and the share preview read them from the row alone.
   * There is no fallback: a row without a title renders no headline.
   */
  headline?: {
    /** The brand's leading image, beside the title. By convention its
     *  best-selling product, so the first thing a reader sees is the object the
     *  figures are about. A bucket URL, like the image block. Optional:
     *  without one the words keep their half and the other half stays empty.
     *
     *  Also the link preview when there is no `ogImage`. */
    image?: { src: string; alt: string };
    /** The link preview card — this image, the title and the snapshot
     *  profit and margin — rendered by scripts/build-og.mjs (1200×630) and
     *  uploaded to the bucket. Re-render and re-upload it when the title, the
     *  snapshot figures or the image change: the card has them baked in. */
    ogImage?: string;
  };
  /** Business.snapshotMonth, set by the page from the row — NEVER authored.
   *  The frozen date the valuation is scored at (valuation/inputs.mjs RULE 4). */
  snapshotMonth?: string | null;
  /**
   * Turns on the valuation card. The VALUE is not stored: it is the multiple
   * applied to trailing-twelve net profit from the metric series, so it
   * cannot disagree with the chart. Omit and the whole row is not rendered —
   * which is the right state for a business nobody has priced.
   */
  valuation?: {
    /**
     * Run the ported model instead of stating a multiple.
     *
     * When present the multiple is COMPUTED — base 2.6 plus whatever the
     * facts support — and `multiple` below is ignored. Leave an answer out
     * rather than guessing it: the model reports what it did not know in
     * `missingSignals`, and a gap that says so is worth more than a guess
     * that does not. See src/valuation/model.mjs.
     */
    inputs?: {
      answers: import("../valuation/model").ValuationAnswers;
      derived?: import("../valuation/model").ValuationDerived;
    };
    /** A stated multiple, for a business nobody has run the model over yet.
     *  Ignored when `inputs` is present. Say where it came from in `note`. */
    multiple?: number;
    /**
     * Score the model as of this date instead of the end of the series.
     *
     * Rarely needed: the default is the last period the figures cover, which
     * is the instant the valuation was ever true at. Set it only where the
     * research was done at a materially different time from the last month of
     * data. It is NEVER "today" — see RULE 4 in valuation/inputs.mjs for the
     * 2.5 → 2.9 drift that rule exists to stop.
     */
    asOf?: string;
    /** Shown under the valuation. What the figure is and is not. */
    basis: string;
    /** Shown under the multiple. Where the multiple itself came from. */
    note?: string;
    /** Required when `inputs.derived.offAmazonSharePct` is set: which channel it
     *  sizes and from what. Not rendered. */
    offAmazonBasis?: string;
  };
  /**
   * The "Additional metrics" grid. Qualitative facts only — anything the
   * metric series already holds is derived in MetricCards.tsx instead, so it
   * cannot drift.
   */
  facts?: Fact[];
  /**
   * Which selling methods this business uses, keyed by an id from
   * businesses/selling-methods.mjs.
   *
   * 🚨 MULTI-SELECT, and that is the point. `Sourcing` in the facts grid names
   * the one method most revenue comes from, because the valuation board needs
   * a single answer to score. This names every method PRESENT, which is the
   * only shape a cross-business chart can count — see the header of
   * selling-methods.mjs for why "Mixed" as a single value destroys it.
   *
   * Anything omitted is `unchecked`, never `no`.
   */
  selling?: import("./selling-methods.mjs").SellingAnswers;
  blocks: Block[];
};

export function profileFor(slug: string): Profile | undefined;

/** A business rendered from local.mjs instead of from the API. Exactly the
 *  shapes the API returns, so a record can move into the database unchanged. */
export type LocalBusiness = {
  business: import("../lib/api").BusinessDetail;
  /** The API's own response shape, so a draft and a fetched profile take the
   *  same code path — toChartPoints for the chart, rowsOfType for the rest. */
  metrics: import("../lib/api").MetricsResponse;
};
