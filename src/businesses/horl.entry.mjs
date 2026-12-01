/** HORL profile (research/horl/). See index.mjs for the contract. */
import { linePct, lineUsd, monthUsd } from '../lib/pct.mjs';
import { TOP_KEYWORDS as HORL_TOP_KEYWORDS, AD_KEYWORDS as HORL_AD_KEYWORDS, AD_KEYWORDS_TOTAL as HORL_AD_KEYWORDS_TOTAL, AD_SPEND as HORL_AD } from './horl.adspend.mjs';

/* ── HORL ── research/horl/ (pnl.json, adspend.json, revenue-corrected.json).
   🚨 The cost to make is a COPY-MAKER'S price, MODELLED: $7.49, the average of the
   lowest listed prices of three China-made rolling-sharpener kits (Made-in-China.com
   snippets, 2026-12-01). It is not HORL's cost. Tariff ASSUMED 20% China, freight
   Freightos CN-USWC on the carton. Fees are Keepa's. Advertising is HORL_AD, never typed. */
const HORL_BUCKET = 'https://storage.googleapis.com/verifiedmargins/products/horl/';
const HORL_PHOTOS = {
  "B07N671F1V": "92b98bfe8f7497dbb63e3225d4d5d0d29d91945494d46ac3328716a72a7b04df",
  "B07N67YTTN": "e4e95b4809c38d418fb4849571eb227b42f23a57025660b817bd634e9a87df22",
  "B08JYKN185": "852e12a81fe710126013155b4da816e2e717b53a6797b058b5b4c977d596b736",
  "B08JYP1LD6": "dab6769468524720c1f7b90dce4dcc5383e4d8ad58e7857429197979cde34284",
  "B08JYPNZLN": "1d86ff99250f6e85698c22f8cbfe0a5972ceeb8dc2d04a730741eafcd8ff064b",
  "B0DK7P1TMC": "56979672284a0ac5d4d19a1011d4c6aa0fc90cb5ee535ad90f193b7d5d44842b",
  "B0GZHR7SX1": "be56d36fcde78e95926b41bc9b676a42d932a262f22299466d5ff13069d55ab1",
  "B0GZNL9FHD": "7c3af8869c021f502b0bca337e03e1202c8792c79108c67ba61e2c7c2377a533"
};
const horlPhoto = (asin) => `${HORL_BUCKET}${HORL_PHOTOS[asin]}.jpg`;
const horlBand = (m) => `${monthUsd(m.low)}–${monthUsd(m.high)} a month`;
/* November 2026 unit economics per product, in dollars (pnl.json products). */
const HORL_COST = {
  horl2: { price: 138.87, make: 7.49, tariff: 1.5, freight: 0.54, fba: 6.48, referral: 20.83, hero: 'B08JYKN185', cbm: '13.2 × 11.9 × 6.9 cm, 0.79 kg', cbmVol: '0.00108 cbm', share: 56.9 },
  horl3: { price: 179.0, make: 7.49, tariff: 1.5, freight: 0.54, fba: 6.43, referral: 26.85, hero: 'B0GZHR7SX1', cbm: '13.4 × 11.8 × 6.9 cm, 0.79 kg', cbmVol: '0.00109 cbm', share: 25.1 },
};
/* The whole brand at November's mix: pnl.json blendedCostSharesPct; the backend seed's COST_LINES. */
const HORL_BLENDED = { price: 132.53, pct: {"referral": 15.0, "fba": 4.456, "make": 5.195, "tariff": 1.04, "freight": 0.373, "ads": 1.3737} };
/* The Margin line for the whole brand is the month's modelled ad spend over the month's whole revenue. */
const HORL_AD_BRAND_PCT = HORL_BLENDED.pct.ads;
const horlPctOf = (amount, price) => +((amount / price) * 100).toFixed(3);
const horlLine = (label, pct, price, extra) => ({ label, pct: -pct, amount: +((pct * price) / 100).toFixed(2), ...extra });
const HORL_LINK_FEES = {
  referral: [{ label: 'Amazon’s referral fees by category', href: 'https://sell.amazon.com/pricing' }],
  fba: [{ label: 'All of Amazon’s size tiers, explained', href: 'https://sellercentral.amazon.com/help/hub/reference/external/GG5KW835AHDJCH8W?locale=en-US' }],
  ad: [
    { label: 'See the ad spend behind this line', href: '/business/horl/advertising/#ad-spend' },
    { label: 'If you want to go in depth, go to the Advertising section', href: '/business/horl/advertising/' },
  ],
};
const HORL_BLENDED_LINES = (() => {
  const p = HORL_BLENDED.price;
  return [
    horlLine('Cost of goods', HORL_BLENDED.pct.make, p, { key: 'cogs', detail: 'The modelled copy-maker’s $7.49 a unit, a look-alike’s price and not HORL’s own cost, at November’s mix.' }),
    horlLine('Tariff', HORL_BLENDED.pct.tariff, p, { detail: 'Assumed: 20% of the modelled cost to make, the rate this site uses for goods made in China. HORL imports from Germany, so this prices a copy, not HORL.' }),
    horlLine('Shipping', HORL_BLENDED.pct.freight, p, { detail: 'The carton at a read sea-freight rate from China, door to door.' }),
    horlLine('Amazon referral fee', HORL_BLENDED.pct.referral, p, { detail: 'Amazon’s published Home & Kitchen rate, a flat 15%.', links: HORL_LINK_FEES.referral }),
    horlLine('FBA fulfilment', HORL_BLENDED.pct.fba, p, { emphasis: true, detail: 'Size tier: Large Standard for every sharpener, units-weighted at November’s mix (accessories in Small and Large Standard).', links: HORL_LINK_FEES.fba }),
    horlLine('Advertising', HORL_AD_BRAND_PCT, p, { detail: `Modelled, not observed: about ${monthUsd(HORL_AD.monthlyUsd.central)} a month over the whole month’s revenue (band ${horlBand(HORL_AD.monthlyUsd)}), all of it tied to the HORL 2 listings. A floor.`, links: HORL_LINK_FEES.ad }),
  ];
})();
const HORL_BREAKDOWN = [
  { name: 'HORL 2 Walnut', asin: 'B08JYKN185', listed: '2022-10-10', sold: 3000, price: 127.2, revenue: 381600, image: horlPhoto('B08JYKN185') },
  { name: 'HORL 3 Walnut', asin: 'B0GZHR7SX1', listed: '2026-05-04', sold: 1000, price: 179, revenue: 179000, image: horlPhoto('B0GZHR7SX1') },
  { name: 'HORL 3 Cruise', asin: 'B0DK7P1TMC', listed: '2024-10-26', sold: 1000, price: 119, revenue: 119000, image: horlPhoto('B0DK7P1TMC') },
  { name: 'HORL 2 Oak', asin: 'B08JYP1LD6', listed: '2022-09-12', sold: 600, price: 127.2, revenue: 76320, image: horlPhoto('B08JYP1LD6') },
  { name: 'HORL 2 Pro', asin: 'B08JYPNZLN', listed: '2022-09-12', sold: 200, price: 349, revenue: 69800, image: horlPhoto('B08JYPNZLN') },
  { name: 'HORL 3 Oak', asin: 'B0GZNL9FHD', listed: '2026-05-06', sold: 300, price: 179, revenue: 53700, image: horlPhoto('B0GZNL9FHD') },
  { name: 'HORL leather strop', asin: 'B07N67YTTN', listed: '2023-07-03', sold: 700, price: 35, revenue: 24500, image: horlPhoto('B07N67YTTN') },
  { name: 'HORL 2 whetstones and strop kit', asin: 'B07N671F1V', listed: '2019-09-02', sold: 200, price: 119, revenue: 23800, image: horlPhoto('B07N671F1V') },
];
const HORL_BLOCKS = (pid) => {
  const c = HORL_COST[pid];
  const name = pid === 'horl2' ? 'HORL 2' : 'HORL 3';
  const ad = HORL_AD.products.find((x) => x.id === pid);
  const landed = +(c.make + c.tariff + c.freight).toFixed(2);
  return [
    {
      type: 'table',
      id: 'cogs-breakdown',
      caption: `COGS — what a rolling sharpener kit like the ${name} costs a factory to make`,
      columns: ['Supplier', 'Track record', 'Buyer rating', 'Sold on Alibaba', 'MOQ', 'Unit price', 'Lead time'],
      rows: [
        ['Made-in-China listing DS-9901B (supplier name not read)', '—', '—', '—', '1,200 pieces', '$6.49–7.39', '—'],
        ['Made-in-China listing DS-9971B (supplier name not read)', '—', '—', '—', '1,200 pieces', '$8.20–9.20', '—'],
        ['Five-angle magnetic diamond rolling stone (supplier name not read)', '—', '—', '—', '500 pieces', '$7.78–8.68', '—'],
        ['Average lowest price — the cost to make used below', '', '', '', '', lineUsd(c.make), ''],
      ],
      note:
        'MODELLED, not quoted, and not HORL’s cost. Three China-made diamond rolling-sharpener kits with a magnetic holder, from Made-in-China.com’s category page, read as search snippets because the page itself blocked the fetch: no supplier name, rating or track record was read, and whether a wood base is included was not stated. HORL says it makes the wood models in the Black Forest, so its own cost per unit is higher and unknown; walnut-and-diamond look-alikes retail at $16–$35. An Accio request is filed in the research folder to replace this table.',
    },
    {
      type: 'table',
      id: 'shipping-breakdown',
      caption: `Shipping — what it costs to move one ${name} from China`,
      attribution: 'freightos',
      noteColumns: [2],
      columns: ['Input', 'Figure', 'Where it comes from'],
      rows: [
        ['Carton', c.cbm, `Keepa’s package for ${c.hero}`],
        ['Volume', c.cbmVol, 'The carton, in cubic metres'],
        ['Rate', '$497 / cbm', 'Less-than-container-load, China → US West Coast, door to door'],
        ['Shipping, per unit', lineUsd(c.freight), `${c.cbmVol} × $497`],
      ],
      note:
        'The rate is the low end of Freightos’ door-to-door band, customs clearance and delivery included and duty excluded. The lane follows the China origin the cost to make assumes; HORL itself imports from Germany.',
    },
    {
      type: 'table',
      id: 'landed-cost',
      caption: `Landed cost — production, duty and shipping, per ${name}`,
      noteColumns: [2],
      columns: ['Line', 'Per unit', 'From'],
      rows: [
        ['Production', lineUsd(c.make), 'Three China-made listings’ lowest prices, averaged — COGS table above'],
        ['Tariff', lineUsd(c.tariff), '20% of the cost to make, assuming China origin — the tariff line below'],
        ['Shipping', lineUsd(c.freight), 'The carton at $497/cbm — shipping table above'],
        ['Landed cost', `$${landed.toFixed(2)}`, 'What one unit costs to reach Amazon’s door, before it sells'],
      ],
      note: `The first three cost lines of the breakdown below, added up: $${landed.toFixed(2)} is ${((landed / c.price) * 100).toFixed(1)}% of the ${lineUsd(c.price)} average sale. It covers making a copy and bringing it in, not Amazon’s fees.`,
    },
    {
      type: 'margin',
      basis: { label: 'Average selling price', value: c.price },
      lines: [
        {
          label: 'Cost of goods', key: 'cogs', pct: -horlPctOf(c.make, c.price), amount: c.make,
          detail: 'MODELLED: $7.49, the average of the lowest listed prices of three China-made rolling-sharpener kits. A copy-maker’s price, not HORL’s cost; HORL’s own is higher and unknown.',
          links: [{ label: 'See landed cost above', href: '#landed-cost' }, { label: 'See COGS breakdown above', href: '#cogs-breakdown' }],
        },
        {
          label: 'Tariff', pct: -horlPctOf(c.tariff, c.price), amount: c.tariff,
          detail: 'Assumed: 20% of the modelled cost to make, the rate this site uses for goods made in China. HORL imports from Germany, where the rate under the EU–US framework was a 15% ceiling in 2025 and has changed since; this prices a copy, not HORL.',
          links: [{ label: 'See COGS breakdown above', href: '#cogs-breakdown' }, { label: 'See landed cost above', href: '#landed-cost' }],
        },
        {
          label: 'Shipping', pct: -horlPctOf(c.freight, c.price), amount: c.freight,
          detail: 'The carton at a read sea-freight rate from China, door to door.',
          links: [{ label: 'See shipping breakdown above', href: '#shipping-breakdown' }, { label: 'See landed cost above', href: '#landed-cost' }],
        },
        { label: 'Amazon referral fee', pct: -15, amount: c.referral, detail: 'Amazon’s published Home & Kitchen rate, a flat 15%.', links: HORL_LINK_FEES.referral },
        {
          label: 'FBA fulfilment', pct: -horlPctOf(c.fba, c.price), amount: c.fba, emphasis: true,
          detail: `Size tier: Large Standard. The ${c.hero} box is ${c.cbm.replace(', 0.79 kg', '')} and 1.74 lb — over Small Standard’s 0.75 in height — and Amazon charges about ${lineUsd(c.fba)} to pick and pack it (Keepa, weighted by November’s units).`,
          links: HORL_LINK_FEES.fba,
        },
        {
          label: 'Advertising', pct: -ad.ratePct.central, amount: +((c.price * ad.ratePct.central) / 100).toFixed(2),
          detail: ad.ratePct.central === 0
            ? 'Modelled, not observed: no ad of theirs could be tied to these listings, which are months old, so the model puts none here. Not the same as no ads.'
            : `Modelled, not observed: about ${monthUsd(ad.monthlyUsd.central)} a month on these listings, ${linePct(ad.ratePct.central)} of their November revenue (band ${horlBand(ad.monthlyUsd)}). A floor.`,
          links: HORL_LINK_FEES.ad,
        },
      ],
      note: 'Before storage, returns, removals and overhead, none of which is modelled: a ceiling on profit, not profit. On a look-alike’s cost to make.',
    },
  ];
};


/* copied from index.mjs: the Keywords they pay for table */
const adKeywordsTable = (rows, total, line) => {
  const single = new Set(rows.map((r) => r[1])).size <= 1;
  /* Rows starting "+ " are the keywords a sample stands for (adspend-spy.mjs
     HEAD + SAMPLE, 2026-10-18), one per product; the note says so. */
  const sampled = rows.filter((r) => r[0].startsWith('+ '));
  const readCount = rows.length - sampled.length;
  const standFor = sampled.reduce((n, r) => n + Number(r[0].match(/^\+ ([\d,]+)/)?.[1].replace(/,/g, '') ?? 0), 0);
  const which = sampled.length
    ? `The ${readCount} keywords read one by one where an ad of theirs was seen, biggest modelled spend first, and ${standFor.toLocaleString('en-US')} smaller ones estimated from a sample of them`
    : `Every keyword where an ad of theirs was seen, ${rows.length} of them, biggest modelled spend first`;
  return {
    type: 'table',
    caption: 'Keywords they pay for',
    columns: ['Keyword', ...(single ? [] : ['Product']), 'Searches a month', 'Their ads', 'Cost per click', 'Ad spend a month'],
    rows: single ? rows.map(([k, , ...rest]) => [k, ...rest]) : rows,
    visibleRows: 10,
    note: `${which}. They add up to $${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} a month — the ${monthUsd(line)} of Amazon ads in the Ad spend table below, before rounding. “Their ads” is their share of Jungle Scout’s sponsored results, weighted by position, or their best sponsored position in the New York read. Where neither Amazon nor Jungle Scout gives a bid, the keyword is listed but not priced.`,
  };
};

/* HORL — Horl Corporation, the US Amazon account of HORL 1993 GmbH (Freiburg).
     research/horl/ in waithowmuch-research. 🚨 The cost of goods on this page is
     a COPY-MAKER'S price (a China-made look-alike kit), MODELLED, not HORL's own
     cost: profit is a ceiling and confidence is LOW. */
  export const HORL_PROFILE = {
    monthlyPerformance: 'ttm-average',
    headline: {
      image: {
        src: horlPhoto('B08JYKN185'),
        alt: 'The HORL 2 rolling knife sharpener: a walnut base holding a magnetic angle block, with a steel rolling cylinder with two sharpening discs',
      },
    },

    /* 🚨 No valuation on purpose. The profit it would multiply is a ceiling on a
       China-made look-alike's cost, several times HORL's own; scoring it gave a
       figure that would read as a price (research/horl/README.md, Open items). */

    facts: [
      { label: 'SKUs', value: '12', note: 'On the storefront; eight carry a sold badge now, and 24 more listings sit under the brand name (older HORL 2 listings and fifteen HORL 3 listings made in late November)', info: 'skus' },
      {
        label: 'Category',
        value: 'Home & Kitchen › Kitchen & Dining › Kitchen Utensils & Gadgets › Knife Sharpeners',
        note: '#8 in Knife Sharpeners for the hero listings',
        info: 'category',
        wide: true,
      },
      { label: 'Product reviews', value: '4,618', note: 'On the HORL 2 and Cruise listings, which share one pool', info: 'reviews' },
      { label: 'Product rating', value: '4.4★', note: 'HORL 2 and Cruise', info: 'rating' },
      { label: 'Seller feedback', value: '93%', note: 'Over 363 ratings', info: 'sellerFeedback' },
      { label: 'Sourcing', value: 'Private label', note: 'Their own design, made in the Black Forest by their account; the makers are not named — an inference', info: 'sourcing', text: true, learnMore: '/business-attributes/' },
      { label: 'Catalogue', value: 'Flagship + complementary', note: 'The HORL 2 family carries the most; the HORL 3, the Cruise, a strop and whetstones sit beside it — an inference', info: 'catalogue', text: true, learnMore: '/business-attributes/' },
      { label: 'Differentiation', value: 'Level 3', note: 'A rolling mechanism and angle block of their own design; no patent number was found — an inference', info: 'differentiation', text: true, learnMore: '/business-attributes/' },
      { label: 'Channels', value: 'Amazon US, own store, retailers', info: 'channels' },
    ],

    selling: {
      'amazon-domestic': {
        status: 'yes',
        note: 'The only channel with a number behind it, and the whole of the revenue on this profile. Horl Corporation holds the buy box on its listings and Amazon sells none of them.',
      },
      'amazon-international': {
        status: 'unchecked',
        note: 'A seller account exists on Amazon Canada with 43 ratings, so something sells there, but no Canadian listing was measured. None was found on the UK or Germany; the German company sells there under its own account.',
      },
      'own-store': {
        status: 'yes',
        note: 'horl.com has a US store with the HORL 3 at $179, the Pro at $399 and the Cruise at $119, the same $119 as Amazon. Its sales are not counted here.',
      },
      'wholesale-out': {
        status: 'yes',
        note: 'Crate & Barrel, Sur La Table and Lee Valley list the HORL 3, and HORL Corporation shows at the Dallas Market Center; a 2024 article counts about 1,400 retailers worldwide. None of it is in the revenue.',
      },
      fba: {
        status: 'yes',
        note: 'Every badged listing ships from Amazon, sold by Horl Corporation: the margin charges Amazon’s pick-and-pack fee.',
      },
      'vendor-1p': { status: 'no', note: 'Amazon sells none of the listings itself; the account holds the buy box on every one read.' },
      'private-label': {
        status: 'yes',
        note: 'Their own brand and design, on listings nobody else holds the buy box on. They say the wood models are made in the Black Forest.',
      },
      arbitrage: { status: 'no' },
      'brand-registry': {
        status: 'yes',
        note: 'A Brand Store at /stores/HORL1993, which Amazon gates behind Brand Registry enrolment.',
      },
    },

    intro:
      'HORL is a German knife-sharpener brand from Freiburg whose rolling sharpener sells in the US through its own Houston account, Horl Corporation. It also sells from its own store and through kitchen retailers.',

    blocks: [
      { type: 'heading', text: 'A sharpener you roll, priced like a knife' },
      {
        type: 'prose',
        text:
          'A HORL holds the knife against a magnet at a fixed 15° or 20°, and a steel cylinder with a diamond and a ceramic face rolls along the blade. The idea is a father’s old plans, picked up by his son, a designer: Otmar and Timo Horl, Freiburg, with a first few hundred made largely by hand in late 2016. It is sold as a premium object, from $127 to $179 on Amazon for the HORL 2 and HORL 3 in walnut or oak, $119 for the Cruise and $349 for the HORL 2 Pro, while walnut-and-diamond look-alikes list at $16 to $35.',
      },
      {
        type: 'prose',
        text:
          'Two generations are on sale. The HORL 2 came first, and on Amazon it is still the biggest line. The HORL 3, listed on Amazon US in May 2026, carries the same shape with a new roller and angle support. The Cruise, listed in October 2024, is a cheaper HORL in recycled plastic with a steel disc, and its price has risen from $99 to $119.',
      },
      {
        type: 'images',
        items: [
          { src: horlPhoto('B08JYKN185'), alt: 'The HORL 2 walnut rolling knife sharpener with its magnetic base, roller and a kitchen knife' },
          { src: horlPhoto('B0GZHR7SX1'), alt: 'The HORL 3 in walnut: a wooden base, magnetic angle block and rolling cylinder' },
          { src: horlPhoto('B0DK7P1TMC'), alt: 'The HORL 3 Cruise rolling knife sharpener, a lighter body with a steel disc' },
        ],
        caption: 'The HORL 2, the HORL 3 and the Cruise, as the brand’s own Amazon listings show them.',
      },

      { type: 'section', id: 'timeline', title: 'Timeline', group: 'Overview' },
      {
        type: 'lede',
        text: 'A father-and-son design from Freiburg, an Amazon account from late 2022, and a business whose December runs five times its summer.',
      },
      {
        type: 'timeline',
        items: [
          { when: '1 Dec 2016', tag: 'Brand', what: 'The first rolling sharpener', detail: 'A few hundred made largely by hand, by the founders’ account to a UK retailer. Dated the 1st: the sources say late 2016.' },
          { when: '1 Jan 2018', tag: 'Brand', what: 'Timo Horl founds HORL-1993 in Freiburg', detail: 'A 2019 local-business article gives the date, and 2018 revenue of €1.4M on 14,000 sharpeners from one product.' },
          { when: '2 Sep 2019', tag: 'Amazon', what: 'The first catalogue listing', detail: 'The corundum whetstones and strop kit for the HORL 2, B07N671F1V, the earliest listing the account’s catalogue holds.' },
          { when: '12 Sep 2022', tag: 'Amazon', what: 'The HORL 2 goes on Amazon US', detail: 'The first HORL 2 listings, with the Houston account tracked from 8 October.' },
          { when: '31 Dec 2023', tag: 'Amazon', what: '$1,181,100 — the first million-dollar month', detail: '6,900 sold, almost all HORL 2.' },
          { when: '26 Oct 2024', tag: 'Amazon', what: 'The Cruise is listed', detail: 'B0DK7P1TMC, the $99 plastic-bodied HORL, the hero listing on the candidate sheet.' },
          { when: '31 Dec 2025', tag: 'Amazon', what: '$1,352,000 — the best month on record', detail: '10,200 sold: 4,000 HORL 2 Walnut at $159 and 4,000 Cruise at $113.' },
          { when: '19 Jan 2026', tag: 'Amazon', what: 'The Cruise reaches $119', detail: 'Raised in small steps from $99 over fourteen months and still badged 1,000+.' },
          { when: '4 May 2026', tag: 'Amazon', what: 'The HORL 3 is listed on Amazon US', detail: 'Walnut, and oak two days later; $169 at first, $179 since 22 September.' },
          { when: '15 May 2026', tag: 'Brand', what: 'About 100 employees, 45 countries', detail: 'A regional interview with a group of seven companies and a first non-family managing director.' },
          { when: '28 Nov 2026', tag: 'Amazon', what: 'Fifteen new HORL 3 listings', detail: 'The Pro, the Dock, whetstones, grinding discs and leather: created in the week of Black Friday, with no offer or badge yet.' },
          { when: '30 Nov 2026', tag: 'Amazon', what: '7,000 sold in November', detail: 'Black Friday pricing, the HORL 2 Walnut at $127.20 against a $159 list.' },
        ],
      },

      { type: 'section', id: 'revenue', title: 'Revenue', group: 'What it earns' },
      {
        type: 'prose',
        text:
          'The year is a Christmas quarter. December 2025 and December 2023 are the two largest months of the series, and the spring and summer months run at a tenth to a quarter of December. The series counts every listing with a badge under the brand name, not only today’s storefront: older HORL 2 listings no longer offered carried the badge with the buy box held by the same account. On the profit side, what is kept rests on a cost to make that nobody at HORL has published, as Margin breakdown says.',
      },
      { type: 'chart' },
      {
        type: 'marketplaces',
        title: 'Which Amazon marketplaces it sells in',
        intro: 'Everything measured is Amazon US.',
        items: [
          { label: 'Amazon United States', short: 'US', share: 100 },
          { label: 'Amazon Canada', short: 'CA', share: 0, note: 'Seller account with 43 ratings; no Canadian listing was measured' },
          { label: 'Amazon UK and Germany', short: 'UK, DE', share: 0, note: 'No seller account for this Houston company; HORL 1993 GmbH sells there under its own' },
        ],
        note: 'Shares of the latest month’s Amazon revenue. Canada was checked for a seller account and no further, so its sales are not counted here.',
      },
      {
        type: 'breakdown',
        intro: 'Eight listings carry a badge. The HORL 2 Walnut alone is two fifths of November, at a Black Friday price.',
        items: HORL_BREAKDOWN,
        note:
          '“Sold / mo” is Amazon’s own badge, a band, hence n+. Revenue is that band times each listing’s buy box at the month’s end, so every row is a floor. Black Friday cut the HORL 2 Walnut and Oak to $127.20, still on at month end; the Pro, $249 until 27 November, was back at its $349 list. The other storefront listings carry no badge and count as zero.',
      },
      {
        type: 'callout',
        text:
          'Revenue is a floor and profit is a ceiling, and this ceiling is far above what HORL itself keeps. The cost to make under it is what a China-made look-alike costs a factory, not what a German-made HORL costs; the Margin breakdown says what that means, and an Accio request is filed to replace it.',
      },

      { type: 'section', id: 'how-it-sells', title: 'How it sells', group: 'What it earns', asOf: true },
      {
        type: 'lede',
        text: 'Amazon is the measured part. Their own store, kitchen retailers and the German company’s own channels sell the same sharpener, and none of them publishes a number.',
      },
      {
        type: 'prose',
        text:
          'On Amazon every badged listing ships from Amazon’s warehouses, sold by Horl Corporation, with Prime, and the buy box has stayed with that account: Amazon sells none of them, and one other seller held it about 6% of the time. The brand string on Amazon is the German company’s, HORL 1993 GmbH, and the seller is a Houston company whose legal link to it was not found, so what this page counts is the US account alone. horl.com and retailers such as Crate & Barrel, Sur La Table and Lee Valley sell the HORL 3 at $179.',
      },
      { type: 'selling' },

      { type: 'section', id: 'margin', title: 'Margin breakdown', group: 'What it earns', asOf: true },
      {
        type: 'lede',
        text:
          'On a cost to make that is a China-made look-alike’s, nearly three quarters of an average sale would be left after Amazon’s fees, a tariff and ads. It is a ceiling, not HORL’s own margin.',
      },
      {
        type: 'prose',
        text:
          'Two products carry the brand: the HORL 2 family and the HORL 3 in wood, together over four fifths of November, each with its own breakdown below and the whole brand at November’s mix last. The cost to make is not HORL’s. Nobody at HORL has said what a unit costs, and what a look-alike costs a Chinese factory is what a new seller could find: $7.49, the average of the lowest listed prices of three diamond rolling-sharpener kits. HORL says it makes the wood models in the Black Forest, with partners, and its own cost per unit will be a multiple of that figure. Fees, freight and ads are measured or read; the cost to make is modelled.',
      },
      {
        type: 'product-margins',
        period: '2026-11',
        products: [
          {
            id: 'horl2',
            label: 'HORL 2',
            sharePct: 56.9,
            blocks: HORL_BLOCKS('horl2'),
          },
          {
            id: 'horl3',
            label: 'HORL 3',
            sharePct: 25.1,
            blocks: HORL_BLOCKS('horl3'),
          },
          {
            id: 'all',
            label: 'Whole brand',
            blended: true,
            blocks: [
              {
                type: 'margin',
                basis: { label: 'Average selling price', value: HORL_BLENDED.price },
                lines: HORL_BLENDED_LINES,
                note: 'The whole brand at November’s mix: the margin the profit series is built from. Cruise and accessories, 18% of the month, are costed at the sharpeners’ shares of price. Before storage, returns, removals and overhead, none of which is modelled: a ceiling on profit, not profit.',
              },
            ],
          },
        ],
      },
      {
        type: 'prose',
        text:
          'Amazon takes a fifth of a sale, and the factory price of a look-alike a twentieth: the gap between $7.49 and a $127–$179 price is the design, the brand and the reviews, which no factory sells. What a German-made unit costs HORL is the one number that would turn this ceiling into a margin, and none is published: HORL names no cost, the only financial figures read are a 2018 revenue of €1.4M and a 2021 net profit of €2.25M, and the US account may buy from the German company at a transfer price nobody has seen.',
      },
      {
        type: 'callout',
        text:
          'The cost to make is the one line that could move this margin by tens of points: at $30 a unit instead of $7.49 the HORL 2’s margin falls by about 16 points. It is priced here on look-alikes because that is the only evidence public, and an Accio request is filed to replace it.',
      },

      { type: 'section', id: 'advertising', title: 'Advertising', group: 'Where demand comes from', asOf: true },
      {
        type: 'strategy',
        label: HORL_AD.strategy,
        points: [
          'About a sixth of the modelled ad spend sits on their own name; the rest is on small, specific phrases — knife sharpener kit, rolling sharpener and the like — where an ad of theirs was seen.',
          'Of the fourteen biggest generic searches their listings rank on, they buy three, among them “rolling knife sharpener” (66,440 a month, first sponsored in the New York read). They do not buy “knife sharpener”, “knife sharpening kit” or “tumbler knife sharpener”.',
          'Ads of theirs were seen on 970 of the 1,208 keywords their listings rank on, and the spend is a floor: automatic campaigns, product-page ads, Sponsored Brands and Display are invisible from outside.',
          'All the modelled spend lands on the HORL 2 listings; none could be tied to the HORL 3 or the Cruise. Off Amazon, no ad library was read.',
        ],
      },
      {
        type: 'table',
        caption: 'Top keywords',
        columns: ['Keyword', 'Searches a month', 'Organic rank', 'Their ads', 'Cost per click', 'Ad spend a month'],
        rows: HORL_TOP_KEYWORDS,
        visibleRows: 10,
        note:
          'Jungle Scout, for the HORL listings: exact-match monthly searches and the best organic position any of them held, among the fifty biggest keywords where one ranks in the top 60 or carries an ad. “Their ads” is the brand’s share of the sponsored results where Jungle Scout’s share of voice was read, weighted by position. Cost per click is Amazon’s own suggested exact bid. Ad spend is modelled; the Keywords they pay for table below carries the rest of the line.',
      },
      adKeywordsTable(HORL_AD_KEYWORDS, HORL_AD_KEYWORDS_TOTAL, HORL_AD.monthlyUsd.central),
      {
        type: 'prose',
        text:
          'Unpaid, a HORL listing is first on “horl knife sharpener” (29,895 a month) and fourth on “rolling knife sharpener” (66,440), but twelfth on “knife sharpener”, a search of about 1.5 million a month, so the name pulls buyers in and the biggest generic search is where a stranger would have to be won. Even “horl 3” is searched 11,719 times a month, which says the HORL 3 launch is already drawing its own name.',
      },
      {
        type: 'channels',
        items: [
          {
            label: 'Amazon Sponsored Products',
            value: `≈ ${monthUsd(HORL_AD.monthlyUsd.central)} a month — modelled`,
            counted: 'Ads on 970 of 1,208 keywords — Jungle Scout share of voice; a New York read of the biggest searches',
            flag: true,
            note:
              `amazon-adspend-spy: per keyword, searches × their share of the sponsored results × a click rate × Amazon’s bid; band ${horlBand(HORL_AD.monthlyUsd)}. The click rate, 3.0% (1.8–4.5%), is borrowed from another brand because no sponsored-dominant row was available to measure one. Five keywords over Jungle Scout’s 50-character limit were not modelled.`,
          },
        ],
        note: 'Off-Amazon advertising is unknown, not zero: no ad library was read.',
      },
      {
        type: 'table',
        id: 'ad-spend',
        caption: 'Ad spend',
        columns: ['Line', 'A month', 'Share of revenue', 'Per sale', 'Basis'],
        noteColumns: [4],
        rows: [
          ...HORL_AD.products.map((p) => [p.label, monthUsd(p.monthlyUsd.central), linePct(p.ratePct.central), lineUsd((p.price * p.ratePct.central) / 100), `Modelled: ${horlBand(p.monthlyUsd)}`]),
          ['Total — the margin line', monthUsd(HORL_AD.monthlyUsd.central), linePct(HORL_AD_BRAND_PCT), lineUsd((HORL_BLENDED.price * HORL_AD_BRAND_PCT) / 100), `Modelled: ${horlBand(HORL_AD.monthlyUsd)}`],
        ],
        note: 'What the Margin breakdown takes off for Amazon advertising, line for line. The total is the whole month’s revenue (Cruise and accessories included) as its denominator; the HORL 2 and HORL 3 rows divide by their own.',
      },

      { type: 'section', id: 'traffic', title: 'Socials and traffic', group: 'Where demand comes from', asOf: true },
      {
        type: 'lede',
        text: 'Their own store, kitchen retailers and a design-press reputation; none of it measured.',
      },
      { type: 'links' },
      {
        type: 'prose',
        text:
          'horl.com runs a US store and the German company sells in 45 countries by its own count. Site traffic and follower counts were not read, so this section says where they are, not how many people they reach. Press found: Bloomberg, T3, GearJunkie, Olive Magazine and Outdoor Life, and design awards: an iF Gold Statement for the HORL 2.',
      },
      {
        type: 'channels',
        caption: 'Off-Amazon presence',
        items: [
          { label: 'Own store — horl.com', href: 'https://www.horl.com/us/en/', value: 'Not measured', note: 'The HORL 3 $179, HORL 3 Pro $399, HORL 3 Cruise $119; a regional article reports the German company’s own webshop at more than half its sales (not confirmed).' },
          { label: 'Kitchen retailers', value: 'Not measured', note: 'Crate & Barrel, Sur La Table and Lee Valley list the HORL 3; about 1,400 retailers worldwide in 2024; the Houston company shows at the Dallas Market Center.' },
        ],
      },

      { type: 'section', id: 'brand-owner', title: 'Brand owner', group: 'Who and when', asOf: true },
      {
        type: 'facts',
        items: [
          { label: 'Brand', value: 'HORL 1993 GmbH', note: 'Freiburg im Breisgau, Germany; the manufacturer string on the listings' },
          { label: 'Amazon seller', value: 'A2T84S8MCPQBX6', note: 'Horl Corporation' },
          { label: 'Address', value: '1900 West Loop South, Houston, TX', note: 'Suite 1550, 77027, as Amazon’s seller record gives it' },
          { label: 'Founders', value: 'Otmar and Timo Horl', note: 'Father and son; Timo is the managing director and founder of HORL-1993' },
          { label: 'Seller feedback', value: '93%', note: 'Over 363 ratings', info: 'sellerFeedback' },
          { label: 'First listing', value: '2 Sep 2019' },
        ],
      },
      {
        type: 'prose',
        text:
          'HORL is a German company: Timo Horl, a designer, founded HORL-1993 in Freiburg on 1 January 2018 after he and his father Otmar revived the old roller-sharpener plans. It had 12 staff in 2019, over 60 in 2024 and about 100 in 2026, with a first non-family managing director in 2026. The US account is Horl Corporation, Houston; its formation date, officers and legal link to the German company were not found, so whether it is a subsidiary, a distributor or the same group is not established.',
      },

      { type: 'section', id: 'to-start', title: 'Test it first', group: 'Build your own', labelled: true, asOf: true },
      {
        type: 'lede',
        text: 'The least you would spend to find out whether a look-alike rolling sharpener sells, before you commit to a full launch — priced on China-made listings, not on HORL’s own German cost.',
      },
      { type: 'validation-strategy' },
      { type: 'validation-launch' },
    ],
  };
