/**
 * Pelto — the authored profile (frontend src/businesses/index.mjs imports this
 * and registers it as PROFILES.pelto).
 *
 * Hand-written from waithowmuch-research research/pelto/ (pnl.json, adspend.json,
 * suppliers.json, revenue-corrected.json). No headline copy here: title, subtitle
 * and snapshot month live on the Business row (backend prisma/seed-pelto-headline.ts,
 * from headline.json). Observational voice: nobody at the company has spoken to us.
 */
import { TOP_KEYWORDS as PE_TOP_KEYWORDS, AD_KEYWORDS as PE_AD_KEYWORDS, AD_KEYWORDS_TOTAL as PE_AD_KEYWORDS_TOTAL, AD_SPEND as PE_AD } from './pelto.adspend.mjs';
import { linePct, lineUsd, monthUsd } from '../lib/pct.mjs';

/* Pelto's listing photos, by ASIN, from our bucket (products/pelto/). Values are
   the content hashes the upload printed; keyed by ASIN. Bucket copies, never
   Amazon's CDN, never /public. */
const PELTO_BUCKET = 'https://storage.googleapis.com/verifiedmargins/products/pelto/';
const PELTO_PHOTOS = {
  B09ZGWR1TT: 'e0e5746a31c66f2c68a97b81e36ab439888317147d520f8be6a0ec3f5630a451',
  B0BBSRQFWP: '8800e859f864ec468edc0368f5d13af8b6ddb563c3433c9d8835c82fbf89bf32',
  B0BHKM4Z1W: 'ad2fc65c149aac243154a7ad728c91dda8775fa8844fd9d02591fc4a105d910a',
  B0BK29C83J: 'b57b56e5ad341aa55497196b6fa3a1257787dd08988fca0c86e1d02bf4bd2896',
  B0C7LP5C2H: '79eddbeeed7c2cf20a24e10267353b18890500b2b3152b49eea45c2521d329c9',
  B0CBCKFKC2: '98192e2f3e6b093cbbda17837c166ec3c82a16a8ca35c7fba124e59672aebec8',
  B0CFT35JTB: 'cadddfb628ab8aec5e8e4b594308120f44e3e2e5a4f082ceecc82a567f57fcf2',
  B0CVW9PNX6: '9a41b4494e773db281e40fac288c9ba113fedb84717df55bd510c7ef998e9f6a',
  B0DCBM2NB9: '2240db9039ed8e69a0c968b712074f9dd4f433a42b23fd1bba3167318f712d8d',
  B0DPYRFDM9: '0b7272002419ee2ae9c5750b3f4a40fd4713a6c09fc53b31f4588a13a4d0d05e',
  B0DWDSKX8P: 'a91b9bfc343b5a927b4c8fb12593b8320dc029596e50dd3dc4724d0f79f69928',
  B0DWV8VQLB: 'db8919fd2b16fe011d424e87a55c007865e18f383093404dbd11881bc95c5763',
};
const peltoPhoto = (asin) => `${PELTO_BUCKET}${PELTO_PHOTOS[asin]}.jpg`;

/* The two main products' November 2026 unit economics, in dollars — research/
   pelto/pnl.json products.*.perUnit. 🚨 EVERY cost to make is MODELLED from
   list prices, none is quoted (suppliers.json, source modelled). Tariff 20% of
   the China-made part, ASSUMED; freight is the carton's volume × Freightos
   CN-USWC $496.67/cbm; FBA is Keepa's pick-and-pack. Advertising is PE_AD,
   never typed. */
const PE_COST = {
  'survival-kit': { price: 17.39, make: 1.46, tariff: 0.21, freight: 0.14, fba: 3.74, referral: 2.61, landed: 1.81, referralPct: 15 },
  bbq: { price: 14.86, make: 6.25, tariff: 0.61, freight: 0.31, fba: 4.53, referral: 1.19, landed: 7.17, referralPct: 8 },
};
const pePct = (id, amount) => -+((amount / PE_COST[id].price) * 100).toFixed(3);
const peAd = (id) => PE_AD.products.find((p) => p.id === id);
const peBand = (m) => `${monthUsd(m.low)}–${monthUsd(m.high)} a month`;
/* The Whole brand tab: pnl.json blendedCostSharesPct, the two products'
   November lines revenue-weighted and applied to the whole catalogue — the SAME
   numbers as the backend seed's COST_LINES (seed-pelto.ts, generated from
   pnl.json). Referral is 15% on the kit and 8% on the BBQ sets, so it blends to
   13.745%. Advertising is PE_AD's rate on the two products, applied to the
   whole brand. */
const PE_BLEND = { cogs: 14.429, tariff: 1.736, freight: 1.024, fba: 23.113, referral: 13.745 };
const PE_REVENUE = 206350.5; // November 2026, the snapshot month — the Business row
const PE_AVG_SALE = 16.58; // $206,350.50 / 12,450 units
const PE_AD_MONTH = (PE_REVENUE * PE_AD.ratePct.central) / 100;
/* The rest of the catalogue (7.6% of November: $15,663.50 over 1,150 units,
   $13.62 a sale) carries the same rate, so the Ad spend table adds up to the line. */
const PE_REST = { month: PE_AD_MONTH - PE_AD.monthlyUsd.central, avgSale: 13.62 };

/** @param {{ adKeywordsTable: Function, topSpend: Function }} helpers from index.mjs */
export function peltoProfile({ adKeywordsTable, topSpend }) {
  return {
    /* 🚨 No headline copy here. The title, subtitle and snapshot month live on
       the Business row — backend prisma/seed-pelto-headline.ts, generated from
       waithowmuch-research research/pelto/headline.json (a DRAFT awaiting the
       owner's review) — and the page reads them from the row alone. The image
       is the survival kit's listing photo, B0DWDSKX8P, the best seller. */
    monthlyPerformance: 'ttm-average',
    headline: {
      image: {
        src: peltoPhoto('B0DWDSKX8P'),
        alt: 'The Pelto Funny Survival Set: a red metal tin with a white lid printed “Shart Emergency Set” above a list of six contents, beside an illustration of a nurse helping an elderly man on a chair',
      },
    },

    valuation: {
      inputs: {
        answers: {
          /* INFERENCES from the public record. One brand on every listing, the
             buy box the seller's own on every top listing, Amazon selling none.
             The listings do not say who makes the parts or where the kits are
             assembled; private label is the nearest answer for what transfers
             (the brand, the artwork and the listings, not a product). */
          primaryMethod: 'private_label',
          /* Flagship: one tin kit is 76% of November and 47% of the trailing
             year; the dozen other listings sit beside it. */
          catalogStructure: 'flagship',
          /* Level 2, an inference: the joke, the artwork and the tin are theirs,
             but the contents are commodity parts any factory sells and rivals
             sell near-copies (Witty Yeti, Hawkrown, unbranded Walmart kits). */
          diffTooling: 'no',
          diffCustom: 'no',
          diffVisible: 'yes',
          /* A READ, weaker than usual: a PELTO word mark is registered to
             Green Crown Ventures LLC (classes 6 and 16, per an aggregator) and
             a brand store exists; enrolment itself was not seen. */
          brandRegistry: 'yes',
        },
        derived: {
          /* RULE 1: the catalogue's first listing, Service Dog ID Tag
             B09F8T1YY9, 2021-09-01. The hero kit dates from 2025-02-07. */
          sellingSince: '2021-09-01',
          /* Summed over the 13 largest review pools (Keepa; the dog-vest sizes
             share one pool each); the dormant listings are left out. */
          reviewTotal: 11458,
          /* Weighted by November revenue over the listings read (all of it). */
          ratingWeighted: 4.6,
          sellerFeedbackPct: 94,
          channels: 'fba',
          /* RULE 2. A seller account exists on Amazon Canada (66 ratings);
             Amazon US is all of the measured revenue. */
          topMarketplaceSharePct: 100,
          marketplaces: ['US', 'CA'],
          /* From score-valuation.mjs, never typed. */
          peakMonthSharePct: 33.08,
          /* RULE 3: offAmazonSharePct unset. A Walmart seller page exists
             under the same entity; nothing was sized. */
        },
      },
      basis:
        'Trailing-twelve net profit at a modelled multiple. Pelto on Amazon US only — the Walmart seller page, if it sells, is excluded and unread.',
      note: 'Base 2.6, adjusted by what the public record supports.',
    },

    facts: [
      /* Keepa seller A24DLVO1E8COJS, storefront=1: 23 ASINs, 19 priced, 12 badged on
         1 Dec; the brand string on 62 ASINs, 39 dormant ones off the storefront. */
      { label: 'SKUs', value: '23', note: 'Gag and gift kits, BBQ rub and spice sets, dog vests, a tire marker; 12 carry a sold badge. Another 39 listings under the brand string are dormant', info: 'skus' },
      /* The hero's own breadcrumb (Keepa categoryTree, B0DWDSKX8P). */
      {
        label: 'Category',
        value: 'Toys & Games › Novelty & Gag Toys › Gag Toys & Practical Jokes',
        note: '#2,244 in Toys & Games for the survival kit',
        info: 'category',
        wide: true,
      },
      { label: 'Product reviews', value: '11,458', note: 'Across the 13 largest review pools; the survival kit has 614', info: 'reviews' },
      { label: 'Product rating', value: '4.6★', note: 'Weighted by the latest month’s sales', info: 'rating' },
      { label: 'Seller feedback', value: '94%', note: 'Over 1,738 ratings — the whole account', info: 'sellerFeedback' },
      { label: 'Sourcing', value: 'Private label', note: 'Their own brand and artwork on commodity parts assembled into a kit; who makes them is not stated — an inference', info: 'sourcing', text: true, learnMore: '/business-attributes/' },
      { label: 'Catalogue', value: 'Flagship + range', note: 'One tin kit carries most of the revenue, with a dozen gift and kit listings beside it — an inference', info: 'catalogue', text: true, learnMore: '/business-attributes/' },
      /* 🚨 Level 2 and an inference — see valuation.answers. */
      { label: 'Differentiation', value: 'Level 2', note: 'The joke, the artwork and the tin are theirs, but the contents are commodity parts and rivals sell near-copies — an inference', info: 'differentiation', text: true, learnMore: '/business-attributes/' },
      { label: 'Channels', value: 'Amazon US, Walmart', info: 'channels' },
    ],

    selling: {
      // ── Channels ──────────────────────────────────────────────────────
      'amazon-domestic': {
        status: 'yes',
        note: 'The only channel with a number behind it, and the whole of the revenue on this profile. The seller holds the buy box on every top listing and Amazon sells none of them.',
      },
      /* 'unchecked', not 'no': the seller has a Canada account with 66 ratings. */
      'amazon-international': {
        status: 'unchecked',
        note: 'A seller account exists on Amazon Canada with 66 ratings; no sold badge was read there. None was found on the UK or Germany.',
      },
      'other-marketplace': {
        status: 'yes',
        note: 'A Walmart marketplace seller page under the same legal entity, 14 ratings. What it sells and how much was not read.',
      },
      /* own-store, tiktok-shop and wholesale-out left unchecked: no website or
         social account of theirs was found, and nobody looked for wholesale. */

      // ── Fulfilment ────────────────────────────────────────────────────
      fba: {
        status: 'yes',
        note: 'The survival kit’s buy box is Amazon-fulfilled and the seller’s own 99.8% of the time: the margin charges Amazon’s pick-and-pack fee.',
      },
      'vendor-1p': { status: 'no', note: 'Amazon sells none of the listings itself; a DealNews deal in July 2026 says “sold by Amazon” for the kit, which Keepa’s offer data does not show.' },

      // ── Supply ────────────────────────────────────────────────────────
      'private-label': {
        status: 'yes',
        note: 'Their own brand and artwork, a registered PELTO mark, on listings nobody else holds the buy box on. Where the parts are made is not stated.',
      },
      arbitrage: { status: 'no' },

      // ── Programmes ────────────────────────────────────────────────────
      'brand-registry': {
        status: 'yes',
        note: 'A Brand Store at /stores/Pelto, which Amazon gates behind Brand Registry enrolment.',
      },
    },

    intro:
      'Pelto is a stocking-stuffer and gag-gift brand: one funny emergency-underwear kit in a metal tin carries most of its Amazon sales, beside BBQ rub sets, dog vests and a handful of small gift listings. It sells from a Brooklyn company’s Amazon account that has traded since 2021.',

    blocks: [
      { type: 'heading', text: 'A joke in a tin, assembled from ordinary parts' },
      {
        type: 'prose',
        text:
          'The Funny Survival Set is a red metal tin with a joke printed on the lid. Inside are six things nobody needs to invent: a pair of one-size disposable underwear, a single wet wipe, a sticker, a log sheet, a sealed “hazmat” bag and a page of instructions. The concept and the packaging are the product; the contents are the kind of parts any factory lists. It sells for $12 to $13 most of the year and for $17 to $23 around Christmas.',
      },
      {
        type: 'prose',
        text:
          'It is not the whole business, and the profile is of the whole account: every listing on the Curious Cantaloupe storefront carries the Pelto brand. The kit was listed in February 2025, and over the trailing year it is under half of revenue; in November, its best month, it was three quarters. The rest is the older line of seasonal gifts, which the Revenue section itemises.',
      },
      /* 🚨 NO FIGURES IN THE CAPTION. The brand's own listing photos, in our bucket. */
      {
        type: 'images',
        items: [
          { src: peltoPhoto('B0DWDSKX8P'), alt: 'The survival kit: a red metal tin printed “Shart Emergency Set” with its six contents listed' },
          { src: peltoPhoto('B0BHKM4Z1W'), alt: 'The BBQ rub gift set: three small seasoning tins in a gift box' },
          { src: peltoPhoto('B0CBCKFKC2'), alt: 'The Cruise Essentials kit of luggage tags and travel accessories' },
        ],
        caption: 'The survival kit, the BBQ rub set and the cruise kit, as the brand’s own Amazon listings show them.',
      },

      { type: 'section', id: 'timeline', title: 'Timeline', group: 'Overview' },
      {
        type: 'lede',
        text: 'Five years as a gift-and-kit seller with a Christmas peak each December, then a joke tin that made the 2025 peak the biggest yet.',
      },
      {
        /* Oldest first. Month-end revenue events date to the last day of the month. */
        type: 'timeline',
        items: [
          { when: '23 Aug 2021', tag: 'Brand', what: 'First use of the PELTO mark', detail: 'As the trademark record gives it; registered in October 2022 for metal goods and paper goods.' },
          { when: '1 Sep 2021', tag: 'Amazon', what: 'The first listing', detail: 'A service-dog ID tag with information cards; the account has been tracked since 31 August 2021.' },
          { when: '31 Dec 2023', tag: 'Amazon', what: '28,700 sold in the first badged December', detail: 'Led by a paper airplane kit, whiskey stones, a BBQ rub set and a scalp massager. The badge counts begin in September 2023.' },
          { when: '31 Dec 2024', tag: 'Amazon', what: '27,550 sold in December 2024', detail: 'Before the survival kit existed: BBQ sets and stocking stuffers.' },
          { when: '7 Feb 2025', tag: 'Amazon', what: 'The Funny Survival Set is listed', detail: 'Two earlier “Shart Survival Set” listings of 2024 were no longer sold.' },
          { when: '31 Dec 2025', tag: 'Amazon', what: '26,200 sold in the first December of the kit', detail: 'The kit alone badged at 9,000, at a month price near $23.' },
          { when: '30 Jun 2026', tag: 'Amazon', what: 'A June spike', detail: 'The kit badged at 3,000 against 1,000 a month before and after it.' },
          { when: '30 Sep 2026', tag: 'Amazon', what: '4,000 kits a month', detail: 'The kit’s badge, up from 1,000 in July, and still 4,000 at the end of October.' },
          { when: '30 Nov 2026', tag: 'Amazon', what: '12,450 sold in November', detail: 'The kit at 9,000, the BBQ rub set at 2,000.' },
        ],
      },

      { type: 'section', id: 'revenue', title: 'Revenue', group: 'What it earns' },
      {
        type: 'prose',
        text:
          'About 45% of a month is kept after Amazon’s fees, a modelled cost to make, an assumed tariff, freight and a thin modelled ad line, and that margin is the story of the kit: the cost of its parts is small against a price of $12 to $23, and Amazon’s two fees take more than a third. What the kit does not escape is the calendar. Its monthly badge runs from 1,000 to 9,000, so a month’s profit is nine times a quiet month’s.',
      },
      {
        type: 'prose',
        text:
          'The series counts every listing on the storefront, priced at each month’s own price; the kit’s price moved from $11.70 in July 2026 to $17.39 in November, so each month uses its own. It starts in September 2023, the first month Amazon’s sold badge exists in Keepa’s history. A badge is a floor and listings under about fifty a month count as zero.',
      },
      { type: 'chart' },
      {
        /* 🚨 Canada at 0%: a seller account with 66 ratings, no badge read. */
        type: 'marketplaces',
        title: 'Which Amazon marketplaces it sells in',
        intro: 'Everything measured is Amazon US.',
        items: [
          { label: 'Amazon United States', short: 'US', share: 100 },
          { label: 'Amazon Canada', short: 'CA', share: 0, note: 'A seller account with 66 ratings; no sold badge was read' },
          { label: 'Amazon UK and Germany', short: 'UK, DE', share: 0, note: 'No seller account' },
        ],
        note: 'Shares of the latest month’s Amazon revenue. Canada is not measured, so nothing there is counted.',
      },
      {
        /* November's badges × each ASIN's November price (revenue-corrected.json):
           every badged listing, so the rows sum to the 2026-11 revenue row exactly. */
        type: 'breakdown',
        intro: 'Twelve listings carried a badge in November. The tin kit is three quarters of the month.',
        items: [
          { name: 'Funny Survival Set — tin kit', asin: 'B0DWDSKX8P', listed: '2025-02-07', sold: 9000, price: 17.39, revenue: 156510, image: peltoPhoto('B0DWDSKX8P') },
          { name: 'BBQ Rub Dads Gift Set, 3 rubs', asin: 'B0BHKM4Z1W', listed: '2022-10-06', sold: 2000, price: 14.99, revenue: 29980, image: peltoPhoto('B0BHKM4Z1W') },
          { name: 'White paint tire marker, 4-pack', asin: 'B09ZGWR1TT', listed: '2022-05-03', sold: 400, price: 12.99, revenue: 5196, image: peltoPhoto('B09ZGWR1TT') },
          { name: 'BBQ & Grill Spice Gift Set, 6 tubes', asin: 'B0DWV8VQLB', listed: '2025-02-11', sold: 300, price: 13.99, revenue: 4197, image: peltoPhoto('B0DWV8VQLB') },
          { name: 'Spices of the Middle East gift set', asin: 'B0DPYRFDM9', listed: '2024-12-10', sold: 200, price: 13.99, revenue: 2798, image: peltoPhoto('B0DPYRFDM9') },
          { name: 'Service dog vest with ID tag, small', asin: 'B0BBSRQFWP', listed: '2022-08-24', sold: 100, price: 22.99, revenue: 2299, image: peltoPhoto('B0BBSRQFWP') },
          { name: 'Cruise Essentials kit, 14 pieces', asin: 'B0CBCKFKC2', listed: '2023-07-07', sold: 50, price: 22.99, revenue: 1149.5, image: peltoPhoto('B0CBCKFKC2') },
          { name: 'Scalp massager in an elf gift box', asin: 'B0CFT35JTB', listed: '2023-08-15', sold: 100, price: 10.99, revenue: 1099, image: peltoPhoto('B0CFT35JTB') },
          { name: 'ESA dog vest bundle, small', asin: 'B0CVW9PNX6', listed: '2024-02-18', sold: 50, price: 20.99, revenue: 1049.5, image: peltoPhoto('B0CVW9PNX6') },
          { name: 'Whiskey stones gift set', asin: 'B0BK29C83J', listed: '2022-10-21', sold: 100, price: 7.99, revenue: 799, image: peltoPhoto('B0BK29C83J') },
          { name: 'Paper airplane kit, 60 holiday sheets', asin: 'B0C7LP5C2H', listed: '2023-06-09', sold: 100, price: 7.99, revenue: 799, image: peltoPhoto('B0C7LP5C2H') },
          { name: 'Lump of coal soap', asin: 'B0DCBM2NB9', listed: '2024-08-06', sold: 50, price: 9.49, revenue: 474.5, image: peltoPhoto('B0DCBM2NB9') },
        ],
        note:
          '“Sold / mo” is Amazon’s own badge, a band, hence n+. Revenue is that band times each listing’s price in the month, so every row is a floor. The storefront has 23 listings, 12 of them badged in November; the 11 others count as zero, as do 39 dormant listings under the brand string.',
      },
      {
        type: 'callout',
        text:
          'Revenue is a floor and profit is a ceiling. The cost to make under the profit is modelled from list prices, not quoted by any factory, and the tariff assumes the parts are made in China; the Margin breakdown shows every line.',
      },

      { type: 'section', id: 'how-it-sells', title: 'How it sells', group: 'What it earns', asOf: true },
      {
        type: 'lede',
        text: 'Amazon US is the measured part. A Walmart seller page exists under the same company; no website or social account of the brand was found.',
      },
      {
        type: 'prose',
        text:
          'On Amazon every listing is sold by the seller, with the buy box all of the time and Amazon selling none of them, and the tin kit ships from Amazon’s warehouses. Off Amazon the trail is thin: a Walmart marketplace seller page under the same legal entity with fourteen ratings, a deal-site entry for the kit in July 2026, and unbranded copies of the kit on Walmart and eBay. There is no website, no Instagram, TikTok or YouTube that could be tied to the brand, which fits a gift brand sold at the moment of search. What follows is presence rather than share, and a method nobody looked for is listed as unchecked rather than counted as absent.',
      },
      { type: 'selling' },

      { type: 'section', id: 'margin', title: 'Margin breakdown', group: 'What it earns', asOf: true },
      {
        type: 'lede',
        text:
          'Of a $17.39 tin kit, more than half is left once Amazon’s two fees, a modelled cost to make, a tariff, freight and advertising are paid — because a kit of parts this cheap in a package this small pays Amazon its smallest fee.',
      },
      {
        type: 'prose',
        text:
          'Two products carry the brand. In November the tin kit was 76% of revenue and the BBQ rub gift sets 17%: together the first set to reach 80%, so each has its own breakdown below and the whole brand, at November’s mix, comes last. 🚨 No cost to make here is a quote. The kit’s parts are priced from published Alibaba, Global Sources and Made-in-China list prices, with kitting and labelling assumed, and the BBQ set’s rub fill, its biggest line, has no price at all and is assumed. Requests to Alibaba’s sourcing agent are filed, and the figures move when they come back.',
      },
      {
        /* 🚨 One breakdown per main product (SKILL §2, "Products"): 75.8% and
           16.6% of November, the first set to reach 80%. Tab ids are the "Test
           it first" product ids. Per-unit figures are PE_COST (pnl.json); the
           `all` tab is PE_BLEND = the seed's COST_LINES. */
        type: 'product-margins',
        period: '2026-11',
        products: [
          {
            id: 'survival-kit',
            label: 'Funny Survival Set',
            sharePct: 75.8,
            blocks: [
              {
                /* waithowmuch-research research/pelto/suppliers.json
                   (source modelled): list prices read from search results,
                   2026-12-01. No supplier was contacted. */
                type: 'table',
                id: 'cogs-breakdown',
                caption: 'COGS — what a survival kit costs to make',
                attribution: 'alibaba',
                columns: ['Supplier', 'Track record', 'Buyer rating', 'Sold on Alibaba', 'MOQ', 'Unit price'],
                rows: [
                  ['Printed hinged metal tin — Alibaba listings', '—', '—', '—', '50–3,000', '$0.45'],
                  ['Disposable emergency underwear — Global Sources, Yiwugo', '—', '—', '—', '100–40,000', '$0.18'],
                  ['Single wet wipe sachet, printed — Alibaba, Beautetrade', '—', '—', '—', '1,000–10,000', '$0.06'],
                  ['“Survivor” die-cut sticker — Noissue and printers', '—', '—', '—', '1,000–5,000', '$0.05'],
                  ['Log sheet and instruction sheet — no listing found', '—', '—', '—', '—', '$0.08'],
                  ['Biohazard zip bag — a US distributor’s list price', '—', '—', '—', '—', '$0.04'],
                  ['Kitting, FNSKU label and poly bag — assumed, no listing', '—', '—', '—', '—', '$0.60'],
                  ['Cost to make used below (modelled, not a quote)', '', '', '', '', lineUsd(PE_COST['survival-kit'].make)],
                ],
                note:
                  'A kit, not a quoted item: nobody was asked for the finished tin. Each part is the central of a range read from published list prices — tin $0.30 to $0.80, underwear $0.10 to $0.35, wipe $0.03 to $0.12, sticker $0.03 to $0.12 — so the parts come to $0.86 and the whole kit to $1.46 with $0.20 of kitting in China and $0.40 of labelling and a poly bag, both assumed. The sheets and the bag have no listing and are assumed too. The printed tin and the wipe film each need a one-time plate or tooling cost nobody quoted; it belongs in “Test it first”, not in the per-unit cost. Where the brand’s own kit is made and assembled is not stated.',
              },
              {
                /* The freight half at the dated LCL rate every profile uses —
                   calibration/freight-rates.json, CN-USWC low end, read
                   2026-09-28. Keepa B0DWDSKX8P: 179 × 110 × 14 mm, 109 g. */
                type: 'table',
                id: 'shipping-breakdown',
                caption: 'Shipping — what it costs to move one kit from China',
                attribution: 'freightos',
                noteColumns: [2],
                columns: ['Input', 'Figure', 'Where it comes from'],
                rows: [
                  ['Carton', '17.9 × 11.0 × 1.4 cm, 0.11 kg', 'Keepa’s package for B0DWDSKX8P, the tin kit'],
                  ['Volume', '0.000276 cbm', 'The carton, in cubic metres'],
                  ['Rate', '$497 / cbm', 'Less-than-container-load, China → US West Coast, door to door'],
                  ['Shipping, per kit', '$0.14', '0.000276 cbm × $497'],
                ],
                note:
                  'The rate is the low end of Freightos’ door-to-door band, customs clearance and delivery included and duty excluded. A flat tin the size of a wallet is nearly free to move by volume; the lane assumes a Chinese factory, which nothing in the listing confirms.',
              },
              {
                /* Derived from the two tables above and the tariff line, so no source logo. */
                type: 'table',
                id: 'landed-cost',
                caption: 'Landed cost — production, duty and shipping, per kit',
                noteColumns: [2],
                columns: ['Line', 'Per kit', 'From'],
                rows: [
                  ['Production', lineUsd(PE_COST['survival-kit'].make), 'Six parts at list prices plus assumed kitting and labelling — COGS table above'],
                  ['Tariff', lineUsd(PE_COST['survival-kit'].tariff), '20% of the China-made part ($1.06), assuming China origin — the tariff line below'],
                  ['Shipping', lineUsd(PE_COST['survival-kit'].freight), 'The kit’s carton at $497/cbm — shipping table above'],
                  ['Landed cost', lineUsd(PE_COST['survival-kit'].landed), 'What one kit costs to reach Amazon’s door, before it sells'],
                ],
                note: 'The first three cost lines of the breakdown below, added up: 10.4% of the $17.39 average price. Amazon’s fees are their own lines. “Test it first” prices its first order on this same figure.',
              },
              {
                type: 'margin',
                basis: { label: 'Average selling price', value: PE_COST['survival-kit'].price },
                lines: [
                  {
                    label: 'Cost of goods',
                    key: 'cogs',
                    pct: pePct('survival-kit', PE_COST['survival-kit'].make),
                    amount: PE_COST['survival-kit'].make,
                    detail: 'Modelled, not quoted: the six parts at the centre of their published list prices ($0.86) plus assumed kitting and labelling ($0.60). Every dollar moves the margin by almost six points.',
                    links: [
                      { label: 'See landed cost above', href: '#landed-cost' },
                      { label: 'See COGS breakdown above', href: '#cogs-breakdown' },
                    ],
                  },
                  {
                    label: 'Tariff',
                    pct: pePct('survival-kit', PE_COST['survival-kit'].tariff),
                    amount: PE_COST['survival-kit'].tariff,
                    detail: 'Assumed: 20% of the $1.06 China-made part (parts and China kitting), the rate this site uses for goods made in China. Neither the listing nor the brand says where the kit is made.',
                    links: [
                      { label: 'See COGS breakdown above', href: '#cogs-breakdown' },
                      { label: 'See landed cost above', href: '#landed-cost' },
                    ],
                  },
                  {
                    label: 'Shipping',
                    pct: pePct('survival-kit', PE_COST['survival-kit'].freight),
                    amount: PE_COST['survival-kit'].freight,
                    detail: 'The kit’s own carton at a read sea-freight rate from China, door to door.',
                    links: [
                      { label: 'See shipping breakdown above', href: '#shipping-breakdown' },
                      { label: 'See landed cost above', href: '#landed-cost' },
                    ],
                  },
                  {
                    label: 'Amazon referral fee',
                    pct: -15,
                    amount: PE_COST['survival-kit'].referral,
                    detail: 'Amazon’s published Toys & Games rate, a flat 15% (Keepa reads 15 on the listing).',
                    links: [{ label: 'Amazon’s referral fees by category', href: 'https://sell.amazon.com/pricing' }],
                  },
                  {
                    /* Keepa product record for B0DWDSKX8P, read 2026-12-01: package
                       179 × 110 × 14 mm, 109 g; pickAndPackFee 374 cents. sources.json
                       carries the same. */
                    label: 'FBA fulfilment',
                    pct: pePct('survival-kit', PE_COST['survival-kit'].fba),
                    amount: PE_COST['survival-kit'].fba,
                    emphasis: true,
                    detail: 'Size tier: Small Standard. The kit’s box, B0DWDSKX8P, is 7.0 × 4.3 × 0.55 in and 3.8 oz — under Small Standard’s 0.75 in height and 16 oz — and Amazon charges $3.74 to pick and pack it. The largest cost line after the sale price itself.',
                    links: [{ label: 'All of Amazon’s size tiers, explained', href: 'https://sellercentral.amazon.com/help/hub/reference/external/GG5KW835AHDJCH8W?locale=en-US' }],
                  },
                  {
                    label: 'Advertising',
                    pct: -peAd('survival-kit').ratePct.central,
                    amount: peAd('survival-kit').perUnit,
                    detail: `Modelled, not observed: about ${monthUsd(peAd('survival-kit').monthlyUsd.central)} a month on this kit’s keywords, ${linePct(peAd('survival-kit').ratePct.central)} of its November revenue (band ${peBand(peAd('survival-kit').monthlyUsd)}), most of it on gag-gift phrases. A floor: it cannot see ads on product pages, automatic campaigns, Sponsored Brands or Display.`,
                    links: [
                      { label: 'See the ad spend behind this line', href: '/business/pelto/advertising/#ad-spend' },
                      { label: 'If you want to go in depth, go to the Advertising section', href: '/business/pelto/advertising/' },
                    ],
                  },
                ],
                note: 'Before storage, inbound placement fees, returns and overhead, none of which is modelled: a ceiling on profit, not profit.',
              },
            ],
          },
          {
            id: 'bbq',
            label: 'BBQ rub gift set',
            sharePct: 16.6,
            blocks: [
              {
                type: 'table',
                id: 'cogs-breakdown',
                caption: 'COGS — what a BBQ rub gift set costs to make',
                attribution: 'alibaba',
                columns: ['Supplier', 'Track record', 'Buyer rating', 'Sold on Alibaba', 'MOQ', 'Unit price'],
                rows: [
                  ['Three dry rub blends, filled — no listing found, assumed', '—', '—', '—', '288 jars', '$2.40'],
                  ['Three tins or jars — Specialty Bottle, Qstomize', '—', '—', '—', '1,000', '$2.25'],
                  ['Printed gift box — Alibaba listings', '—', '—', '—', '5,000', '$0.80'],
                  ['Kitting — a prep centre’s bundling fee, assumed', '—', '—', '—', '—', '$0.80'],
                  ['Cost to make used below (modelled, not a quote)', '', '', '', '', lineUsd(PE_COST.bbq.make)],
                ],
                note:
                  'A food kit, so the assumption that matters is the rub itself: no price per filled jar was found, and a US co-packer is assumed, because importing filled seasoning needs an FDA-registered foreign facility and prior notice on every shipment. The containers and the box are published list prices ($1.50 to $4.26 for the three tins, $0.30 to $1.50 for the box); the rub, $2.40, is our figure. The range for the whole set is $3.70 to $10.86.',
              },
              {
                type: 'table',
                id: 'shipping-breakdown',
                caption: 'Shipping — what it costs to move one set from China',
                attribution: 'freightos',
                noteColumns: [2],
                columns: ['Input', 'Figure', 'Where it comes from'],
                rows: [
                  ['Carton', '13.2 × 10.4 × 4.6 cm, 0.29 kg', 'Keepa’s package for B0BHKM4Z1W, the three-rub set'],
                  ['Volume', '0.000631 cbm', 'The carton, in cubic metres'],
                  ['Rate', '$497 / cbm', 'Less-than-container-load, China → US West Coast, door to door'],
                  ['Shipping, per set', '$0.31', '0.000631 cbm × $497'],
                ],
                note: 'The same Freightos reading as the kit: the low end of the door-to-door band, duty excluded. Only the empty tins and boxes would come from China; the rub is assumed filled in the US, so this is a ceiling on the freight.',
              },
              {
                type: 'table',
                id: 'landed-cost',
                caption: 'Landed cost — production, duty and shipping, per set',
                noteColumns: [2],
                columns: ['Line', 'Per set', 'From'],
                rows: [
                  ['Production', lineUsd(PE_COST.bbq.make), 'Rub, tins, box and kitting at modelled prices — COGS table above'],
                  ['Tariff', lineUsd(PE_COST.bbq.tariff), '20% of the imported part ($3.05), assuming China origin — the tariff line below'],
                  ['Shipping', lineUsd(PE_COST.bbq.freight), 'The set’s carton at $497/cbm — shipping table above'],
                  ['Landed cost', lineUsd(PE_COST.bbq.landed), 'What one set costs to reach Amazon’s door, before it sells'],
                ],
                note: 'The first three cost lines of the breakdown below, added up: 48.3% of the $14.86 average price, which is why this product keeps so little.',
              },
              {
                type: 'margin',
                basis: { label: 'Average selling price', value: PE_COST.bbq.price },
                lines: [
                  {
                    label: 'Cost of goods',
                    key: 'cogs',
                    pct: pePct('bbq', PE_COST.bbq.make),
                    amount: PE_COST.bbq.make,
                    emphasis: true,
                    detail: 'Modelled, not quoted, and the least certain figure on the page: the rub fill ($2.40) has no listing behind it. The set’s cost to make is 42% of its price.',
                    links: [
                      { label: 'See landed cost above', href: '#landed-cost' },
                      { label: 'See COGS breakdown above', href: '#cogs-breakdown' },
                    ],
                  },
                  {
                    label: 'Tariff',
                    pct: pePct('bbq', PE_COST.bbq.tariff),
                    amount: PE_COST.bbq.tariff,
                    detail: 'Assumed: 20% of the $3.05 imported part (tins and box); the rub is assumed filled in the US.',
                    links: [
                      { label: 'See COGS breakdown above', href: '#cogs-breakdown' },
                      { label: 'See landed cost above', href: '#landed-cost' },
                    ],
                  },
                  {
                    label: 'Shipping',
                    pct: pePct('bbq', PE_COST.bbq.freight),
                    amount: PE_COST.bbq.freight,
                    detail: 'The set’s own carton at a read sea-freight rate from China, door to door.',
                    links: [
                      { label: 'See shipping breakdown above', href: '#shipping-breakdown' },
                      { label: 'See landed cost above', href: '#landed-cost' },
                    ],
                  },
                  {
                    label: 'Amazon referral fee',
                    pct: -8,
                    amount: PE_COST.bbq.referral,
                    detail: 'Amazon’s published Grocery & Gourmet Food rate: 8% while the price is $15.00 or less, 15% above it. At $14.99 the set sits one cent under the line.',
                    links: [{ label: 'Amazon’s referral fees by category', href: 'https://sell.amazon.com/pricing' }],
                  },
                  {
                    /* Keepa product record for B0BHKM4Z1W, read 2026-12-01: package
                       132 × 104 × 46 mm, 290 g; pickAndPackFee 464 cents; B0DWV8VQLB
                       378 cents; units-weighted for November, $4.53. */
                    label: 'FBA fulfilment',
                    pct: pePct('bbq', PE_COST.bbq.fba),
                    amount: PE_COST.bbq.fba,
                    emphasis: true,
                    detail: 'Size tier: Large Standard. The three-rub set’s box, B0BHKM4Z1W, is 5.2 × 4.1 × 1.8 in and 10.2 oz — the 1.8 in is over Small Standard’s 0.75 in — and Amazon charges $4.64 to pick and pack it; the six-tube set pays $3.78. Weighted by November’s units, $4.53, nearly a third of the price.',
                    links: [{ label: 'All of Amazon’s size tiers, explained', href: 'https://sellercentral.amazon.com/help/hub/reference/external/GG5KW835AHDJCH8W?locale=en-US' }],
                  },
                  {
                    label: 'Advertising',
                    pct: -peAd('bbq').ratePct.central,
                    amount: peAd('bbq').perUnit,
                    detail: `Modelled, not observed: about ${monthUsd(peAd('bbq').monthlyUsd.central)} a month on this set’s keywords, ${linePct(peAd('bbq').ratePct.central)} of its November revenue (band ${peBand(peAd('bbq').monthlyUsd)}). A floor, and the margin ceiling binds here: at a 20% ad rate this set would lose money.`,
                    links: [
                      { label: 'See the ad spend behind this line', href: '/business/pelto/advertising/#ad-spend' },
                      { label: 'If you want to go in depth, go to the Advertising section', href: '/business/pelto/advertising/' },
                    ],
                  },
                ],
                note: 'Before storage, returns and overhead, none of which is modelled: a ceiling on profit, not profit.',
              },
            ],
          },
          {
            id: 'all',
            label: 'Whole brand',
            blended: true,
            blocks: [
              {
                /* 🚨 The backend seed builds the profit and ad-spend series from
                   the SAME numbers (seed-pelto.ts COST_LINES, generated from
                   pnl.json): PE_BLEND + PE_AD's rate. 54.796% off leaves 45.204%. */
                type: 'margin',
                basis: { label: 'Average selling price', value: PE_AVG_SALE },
                lines: [
                  {
                    label: 'Cost of goods',
                    key: 'cogs',
                    pct: -PE_BLEND.cogs,
                    emphasis: true,
                    detail: 'Each product’s modelled cost to make, on November’s mix — $1.46 for the kit and $6.25 for the BBQ set — with the rest of the catalogue at the same share. See each product’s tab for its parts.',
                  },
                  { label: 'Tariff', pct: -PE_BLEND.tariff, detail: 'Assumed: 20% of the China-made part of each product.' },
                  { label: 'Shipping', pct: -PE_BLEND.freight, detail: 'Each product’s carton at the same Freightos sea-freight rate, on November’s mix.' },
                  {
                    label: 'Amazon referral fee',
                    pct: -PE_BLEND.referral,
                    detail: 'Amazon’s published rates: 15% on the Toys & Games kit and 8% on the Grocery BBQ sets, blended on November’s mix.',
                    links: [{ label: 'Amazon’s referral fees by category', href: 'https://sell.amazon.com/pricing' }],
                  },
                  {
                    label: 'FBA fulfilment',
                    pct: -PE_BLEND.fba,
                    detail: 'Size tier: Small Standard for the kit ($3.74) and Large Standard for the BBQ sets ($4.53); the kit’s box is 7.0 × 4.3 × 0.55 in and 3.8 oz. On November’s mix, the largest cost line.',
                    links: [{ label: 'All of Amazon’s size tiers, explained', href: 'https://sellercentral.amazon.com/help/hub/reference/external/GG5KW835AHDJCH8W?locale=en-US' }],
                  },
                  {
                    label: 'Advertising',
                    pct: -PE_AD.ratePct.central,
                    detail: `Modelled, not observed: ${linePct(PE_AD.ratePct.central)} of revenue — amazon-adspend-spy’s rate on the two products (about ${monthUsd(PE_AD.monthlyUsd.central)} a month on them, band ${peBand(PE_AD.monthlyUsd)}), applied here to the whole brand. A floor.`,
                    links: [
                      { label: 'See the ad spend behind this line', href: '/business/pelto/advertising/#ad-spend' },
                      { label: 'If you want to go in depth, go to the Advertising section', href: '/business/pelto/advertising/' },
                    ],
                  },
                ],
                note:
                  'Before storage, returns, removals and overhead, none of which is modelled: a ceiling on profit, not profit. The profit series uses this November breakdown for every month, though the kit did not exist before February 2025 and November is the peak: earlier months had a different mix, so they show the shape of the series, not their own margins.',
              },
            ],
          },
        ],
      },
      {
        type: 'prose',
        text:
          'Amazon is paid more than the factory. The referral and pick-and-pack fees take more than a third of every kit sale against a tenth for making and moving it, because the kit is small enough to pay Amazon’s smallest fulfilment fee while its parts cost cents. The BBQ set is the contrast: its fee is higher, its seasoning is food, its price sits a cent under the line where Amazon’s referral doubles, and about a seventh of its price is left. Put together, the kit is what makes the brand profitable, and its profit is a Christmas profit.',
      },
      {
        type: 'callout',
        text:
          'The line that could move this margin most is the cost to make, and none of it is quoted: the kit’s parts are list prices and the BBQ rub is an assumption. For the kit every dollar moves the margin by almost six points; for the BBQ set, by almost seven. Amazon’s fees, by contrast, are read, and the tariff assumes China.',
      },

      { type: 'section', id: 'advertising', title: 'Advertising', group: 'Where demand comes from', asOf: true },
      {
        /* amazon-adspend-spy's strategy.label, adspend.json 2026-12-01, read at New York 10001. */
        type: 'strategy',
        label: PE_AD.strategy,
        points: [
          'The modelled spend is small and sits on gag-gift phrases: “funny gag gifts”, “gag gifts funny”, “yankee swap gifts”, “funny santa gifts” and “pranks for adults” carry the most. None of it is on their own name; the brand name is not what shoppers type for a joke tin.',
          'Of the fifteen biggest generic searches their listings rank on — “white elephant gifts”, “gifts for dad”, “mens stocking stuffers” — they buy none, and no ad of theirs was in the New York read of any of them. The kit ranks only from the fifteenth place to the fifty-fourth on them unpaid.',
          'Ads of theirs were seen on 73 keywords read one by one, and the spend is a floor: automatic campaigns, product-page ads, Sponsored Brands and Display are invisible from outside.',
          'Off Amazon, no ad library was read: the brand has no site or social account to look for.',
        ],
      },
      {
        type: 'table',
        caption: 'Top keywords',
        columns: ['Keyword', 'Searches a month', 'Organic rank', 'Their ads', 'Cost per click', 'Ad spend a month'],
        rows: PE_TOP_KEYWORDS,
        visibleRows: 10,
        note: `Jungle Scout, for the two products’ listings: exact-match monthly searches and the best organic position any of them held, among the fifty biggest keywords where one ranks in the top 60 or carries an ad. “Their ads” is the brand’s share of the sponsored results where Jungle Scout’s share of voice was read, weighted by position. Cost per click is Amazon’s own suggested exact bid. Ad spend is modelled. These fifty carry ${monthUsd(topSpend(PE_TOP_KEYWORDS))} of the ${monthUsd(PE_AD.monthlyUsd.central)} a month; the rest is on keywords outside the fifty, listed in the next table.`,
      },
      adKeywordsTable(PE_AD_KEYWORDS, PE_AD_KEYWORDS_TOTAL, PE_AD.monthlyUsd.central),
      {
        type: 'prose',
        text:
          'Unpaid, the kit ranks between 15th and 54th on the big gift searches — 15th on “dad gifts”, 25th on “gifts for dad”, 35th on “white elephant gifts for adults” — and its ads sit instead on the humour phrases a shopper types when the joke is already the plan. The searches it pays for are the ones a gift buyer uses when looking for something funny, not for a category.',
      },
      {
        type: 'prose',
        text:
          'So the sales are not bought. A keyword read cannot say where they come from: a high sales rank on the kit’s own listing, 614 reviews at 4.7 stars, the white-elephant and Secret Santa calendar, and campaigns invisible from outside are all candidates, and the brand’s own search-term report would settle it.',
      },
      {
        type: 'channels',
        items: [
          {
            label: 'Amazon Sponsored Products',
            value: `≈ ${monthUsd(PE_AD.monthlyUsd.central)} a month on the two products, ${linePct(PE_AD.ratePct.central)} of their revenue — modelled`,
            counted: 'Ads on 73 keywords — Jungle Scout share of voice; a New York read of 15 searches, none showing an ad of theirs',
            flag: true,
            note: `amazon-adspend-spy: per keyword, searches × their share of the sponsored results × a click rate × Amazon’s bid; band ${peBand(PE_AD.monthlyUsd)}. The click rate, 3.0% (1.8–4.5%), is borrowed from another brand because no row here was sponsored-dominant enough to measure one. Thirteen keywords with ads of theirs have no Amazon bid and are not priced. A floor: ads on product pages, automatic targeting, Sponsored Brands and Display are invisible to it, and a bid is not what a click is billed. The Ad spend table below is exactly what the margin takes off.`,
          },
        ],
        note: 'Off-Amazon advertising is unknown, not zero: no ad library was read.',
      },
      {
        /* The Margin breakdown's advertising lines, row for row, built from
           PE_AD: one row per product tab, the rest of the catalogue at the same
           rate, and the Whole brand line. check-profile fails if they drift. */
        type: 'table',
        id: 'ad-spend',
        caption: 'Ad spend',
        columns: ['Line', 'A month', 'Share of revenue', 'Per sale', 'Basis'],
        noteColumns: [4],
        rows: [
          ...PE_AD.products.map((p) => [p.label, monthUsd(p.monthlyUsd.central), linePct(p.ratePct.central), lineUsd(p.perUnit), `Modelled: ${peBand(p.monthlyUsd)}`]),
          ['The rest of the catalogue', monthUsd(PE_REST.month), linePct(PE_AD.ratePct.central), lineUsd((PE_REST.avgSale * PE_AD.ratePct.central) / 100), 'The two products’ rate, applied: not modelled keyword by keyword'],
          ['Total — the margin line', monthUsd(PE_AD_MONTH), linePct(PE_AD.ratePct.central), lineUsd((PE_AVG_SALE * PE_AD.ratePct.central) / 100), `Modelled: ${peBand(PE_AD.monthlyUsd)} on the two products`],
        ],
        note: 'What the Margin breakdown takes off for Amazon advertising, line for line. Per sale is the share of each product’s average sale, and of the $16.58 brand average on the last row.',
      },

      /* Socials and traffic OMITTED: no website, Instagram, TikTok, Facebook or
         YouTube was found for the brand; the Walmart seller page is covered in
         How it sells. An empty section would read as "looked and found nothing". */

      { type: 'section', id: 'brand-owner', title: 'Brand owner', group: 'Who and when', asOf: true },
      {
        type: 'facts',
        items: [
          { label: 'Company', value: 'Green Crown Ventures LLC', note: 'Amazon’s business name for the seller account' },
          { label: 'Amazon seller', value: 'A24DLVO1E8COJS', note: 'Curious Cantaloupe — 23 listings, all of them the Pelto brand' },
          { label: 'Address', value: '5314 16th Avenue, Suite 139, Brooklyn, NY', note: '11204, as Amazon’s seller record gives it; a building of many small suites' },
          { label: 'Trademark', value: 'PELTO', note: 'Registered October 2022 to the same company for metal and paper goods, per a third-party record' },
          { label: 'Seller feedback', value: '94%', note: 'Over 1,738 ratings', info: 'sellerFeedback' },
          { label: 'First listing', value: '1 Sep 2021', note: 'The catalogue’s; the survival kit dates from 7 Feb 2025' },
        ],
      },
      {
        type: 'prose',
        text:
          'Pelto is the brand of Green Crown Ventures LLC, a Brooklyn company that sells on Amazon as Curious Cantaloupe and on Walmart under the same name. No founder, interview, website or social account was found; the only owner facts are the company, its address, its trademark and its seller record. Nothing in the public record covers the kit’s protection beyond that: no trademark for “Funny Survival Set”, “Butt Saver” or “Survivor” and no design patent or copyright was found, and rivals — Witty Yeti, Hawkrown, Accoutrements, and unbranded copies on Walmart with the same six contents — sell the same idea. Nobody at the company has spoken to us: every fact here comes from Keepa, Amazon and the public web.',
      },

      { type: 'section', id: 'valuation', title: 'Valuation', group: "What it's worth" },
      {
        type: 'lede',
        text:
          'Nobody has priced this business. What follows is a model — a base multiple moved by what the public record supports — applied to trailing-twelve profit, and it prices Pelto on Amazon US alone.',
      },
      { type: 'valuation' },
      {
        type: 'valuation-board',
        note:
          'The Walmart seller page is excluded: it exists and nothing about its sales was read. The profit being multiplied rests on modelled costs to make, none of them quoted, and an assumed China tariff, and deducts no overhead, so on that basis this figure is an upper bound.',
      },
      {
        type: 'prose',
        text:
          'The positives are what has been built: five years of trading, over 11,000 reviews at 4.6 stars across the largest listings, a registered brand name, an enrolled brand store and three measured Christmases. The negatives are the shape of the year and of the catalogue: a third of the trailing year’s revenue falls in one month, all of it is on Amazon US, one kit carries most of it, and seller feedback sits just under the line the model rewards. Taking the single profit month, November, as the headline would value the brand at about twice this.',
      },
      {
        type: 'prose',
        text:
          'Sourcing, catalogue shape, the differentiation level and Brand Registry are inferences from the public record, and they are the first things to put to the owner — above all what the kit’s parts and assembly really cost, because that is the one line of the profit nobody outside the account can read. The joke and the tin are the part a copy has to match, and unbranded copies of the same six contents already sit on Walmart and eBay.',
      },

      /* LAST in the blocks: the nav lists it below Links & sources under a
         "Build your own" rule. The published estimate is created by
         make-validation-launch.mjs. These blocks carry no data. */
      { type: 'section', id: 'to-start', title: 'Test it first', group: 'Build your own', labelled: true, asOf: true },
      {
        type: 'lede',
        text: 'The least you would spend to find out whether a copy sells, before you commit to a full launch.',
      },
      { type: 'validation-strategy' },
      { type: 'validation-launch' },
    ],
  
  };
}
