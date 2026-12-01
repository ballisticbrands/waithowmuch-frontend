/**
 * tales — the Advertising section's tables.
 *
 * 🚨 GENERATED. waithowmuch-research skills/amazon-adspend-spy/scripts/
 * profile-tables.mjs from research/tales/adspend.json (read 2026-12-01).
 * Re-run that script rather than editing a row.
 */

/** What the Margin breakdown's advertising line is made of: central and band,
 *  for the whole brand and each product (per-unit at the product's price).
 *  The profile builds the line AND the Advertising section's "Ad spend" table
 *  from this object, so they cannot disagree. */
export const AD_SPEND = {
  "month": "2026-11",
  "strategy": "Long-tail phrases",
  "monthlyUsd": {
    "low": 3231,
    "central": 5189,
    "high": 7637
  },
  "ratePct": {
    "low": 0.183,
    "central": 0.294,
    "high": 0.433
  },
  "products": [
    {
      "id": "deck",
      "label": "TALES 150 conversation-card deck (all editions)",
      "price": 39,
      "monthlyUsd": {
        "low": 3231,
        "central": 5189,
        "high": 7637
      },
      "ratePct": {
        "low": 0.183,
        "central": 0.294,
        "high": 0.433
      },
      "perUnit": 0.11
    }
  ]
};

/** The 50 biggest keywords a listing of theirs ranks on (organic top 60, or an
 *  ad): Jungle Scout exact monthly searches, best positions, Amazon's own
 *  suggested exact bid (Jungle Scout's where Amazon gave none), and the
 *  modelled ad spend a month on that keyword. */
export const TOP_KEYWORDS = [
  ["thanksgiving","947,574","—","1% of ads","$0.48","$75"],
  ["family games","654,002","#55","None","$1.09","$0"],
  ["crunch labs","535,613","—","None","$1.04","$0"],
  ["family games for kids and adults","229,787","#92","under 1% of ads","$0.72","$1"],
  ["monopoly","201,869","—","None","$0.71","$0"],
  ["games for kids","194,561","—","None","$1.04","$0"],
  ["game","156,296","#56","None","$0.75","$0"],
  ["rummikub","145,641","—","None","$0.72","$0"],
  ["color stack challenge game","130,463","#89","None","$0.89","$0"],
  ["connect 4","117,253","—","None","$1.03","$0"],
  ["family","113,727","#18","None","$2.28","$0"],
  ["flip 7 card game","111,430","—","None","$0.79","$0"],
  ["family game night","106,689","#54","14% of ads","$1.33","$616"],
  ["hues and cues board game","105,068","#132","None","$0.79","$0"],
  ["exploding kittens","100,679","#98","None","$0.89","$0"],
  ["kids games 4-8","100,516","#112","None","$1.51","$0"],
  ["cards","99,194","#101","None","$1.21","$0"],
  ["drinking games","96,965","#120","None","$0.52","$0"],
  ["adult games for game night","89,653","#125","None","$0.66","$0"],
  ["color stack","87,056","—","None","$0.76","$0"],
  ["magical athlete board game","82,219","#109","None","$0.77","$0"],
  ["card games for kids","78,592","#51","None","$0.75","$0"],
  ["family game","73,702","#24","None seen","$1.20","$0"],
  ["retro","70,708","—","None","$0.55","$0"],
  ["card games for families","68,253","#31","None","$0.99","$0"],
  ["family games for adults","63,865","#33","under 1% of ads","$1.02","$2"],
  ["road trip essentials","60,575","#127","under 1% of ads","$2.97","$2"],
  ["kids card games","60,344","#58","None","$0.89","$0"],
  ["simon game","59,294","#111","None","$1.05","$0"],
  ["family card games","58,803","#6","33% of ads","$0.90","$293"],
  ["couples games","56,918","#6","None seen","$0.88","$0"],
  ["tapple","56,450","#54","None seen","$0.42","$0"],
  ["lyrically correct game","56,397","#41","None seen","—","$0"],
  ["fun family games","55,535","#42","None seen","$0.70","$0"],
  ["cats and robbers game","51,255","—","None","$0.80","$0"],
  ["twister game","50,950","#68","None","$1.09","$0"],
  ["the challenge","48,589","—","None","$1.07","$0"],
  ["teen toys","48,275","—","None","$2.24","$0"],
  ["dice games","48,183","—","None","$0.86","$0"],
  ["couples gift","47,913","—","under 1% of ads","$1.14","under $1"],
  ["games for teens","47,178","#38","None","$1.05","$0"],
  ["herd mentality game","47,000","#37","None","$0.62","$0"],
  ["connect 4 game","46,331","—","None","$0.90","$0"],
  ["blank slate game","46,253","—","None","$0.73","$0"],
  ["ransom notes game","46,092","#35","None","$0.60","$0"],
  ["trivia games","45,700","#55","None seen","$0.98","$0"],
  ["game night","45,284","#81","under 1% of ads","$0.50","$1"],
  ["teen must haves 2026 girls","44,462","#40","None seen","—","$0"],
  ["table games","44,270","#71","None","$0.96","$0"],
  ["hitster game","43,485","#44","None seen","—","$0"],
];

/** Every keyword an ad of theirs was seen on, biggest modelled spend first:
 *  keyword, product, searches a month, their ads, cost per click, modelled
 *  spend a month (to the cent, so the rows visibly add up to the total). */
export const AD_KEYWORDS = [
  ["tales couples edition","TALES 150 conversation-card deck (all editions)","8,188","99% of ads","$4.56","$1107.35"],
  ["family game night","TALES 150 conversation-card deck (all editions)","106,689","14% of ads","$1.33","$616.40"],
  ["tales family edition game","TALES 150 conversation-card deck (all editions)","40,930","34% of ads","$0.77","$317.40"],
  ["family card games","TALES 150 conversation-card deck (all editions)","58,803","33% of ads","$0.90","$293.14"],
  ["group chat card game","TALES 150 conversation-card deck (all editions)","20,416","34% of ads","$1.20","$252.76"],
  ["teens gifts for girls","TALES 150 conversation-card deck (all editions)","19,258","25% of ads","$1.57","$230.94"],
  ["tales family edition","TALES 150 conversation-card deck (all editions)","5,053","74% of ads","$1.66","$185.86"],
  ["conversation cards","TALES 150 conversation-card deck (all editions)","18,753","34% of ads","$0.98","$185.08"],
  ["teen games","TALES 150 conversation-card deck (all editions)","22,090","19% of ads","$1.05","$134.78"],
  ["games for teen boys","TALES 150 conversation-card deck (all editions)","13,225","42% of ads","$0.77","$127.94"],
  ["trivia","TALES 150 conversation-card deck (all editions)","21,657","25% of ads","$0.59","$97.60"],
  ["viral teen gifts","TALES 150 conversation-card deck (all editions)","8,257","25% of ads","$1.54","$97.12"],
  ["thanksgiving","TALES 150 conversation-card deck (all editions)","947,574","1% of ads","$0.48","$75.05"],
  ["fun card games","TALES 150 conversation-card deck (all editions)","19,517","14% of ads","$0.71","$59.36"],
  ["family thanksgiving games","TALES 150 conversation-card deck (all editions)","8,191","27% of ads","$0.83","$54.11"],
  ["fun adult games for game night","TALES 150 conversation-card deck (all editions)","8,838","15% of ads","$0.65","$26.30"],
  ["i should have known that trivia game","TALES 150 conversation-card deck (all editions)","11,891","5% of ads","$0.91","$17.82"],
  ["wall hunt game","TALES 150 conversation-card deck (all editions)","18,102","6% of ads","$0.53","$17.56"],
  ["huellia juego familiar","TALES 150 conversation-card deck (all editions)","8,047","5% of ads","$0.86","$10.57"],
  ["family gift","TALES 150 conversation-card deck (all editions)","32,511","1% of ads","$1.14","$9.12"],
  ["date","TALES 150 conversation-card deck (all editions)","16,842","1% of ads","$1.24","$6.83"],
  ["games for 2","TALES 150 conversation-card deck (all editions)","16,663","1% of ads","$1.14","$4.73"],
  ["random things","TALES 150 conversation-card deck (all editions)","10,828","1% of ads","$1.18","$2.41"],
  ["card games for kids ages 4-8","TALES 150 conversation-card deck (all editions)","21,808","under 1% of ads","$0.77","$2.22"],
  ["hues and cues game","TALES 150 conversation-card deck (all editions)","5,132","2% of ads","$0.53","$1.74"],
  ["story cubes","TALES 150 conversation-card deck (all editions)","4,539","2% of ads","$0.80","$1.64"],
  ["road trip essentials","TALES 150 conversation-card deck (all editions)","60,575","under 1% of ads","$2.97","$1.62"],
  ["family games for adults","TALES 150 conversation-card deck (all editions)","63,865","under 1% of ads","$1.02","$1.56"],
  ["family games for kids and adults","TALES 150 conversation-card deck (all editions)","229,787","under 1% of ads","$0.72","$1.49"],
  ["game night","TALES 150 conversation-card deck (all editions)","45,284","under 1% of ads","$0.50","$1.29"],
  ["thanksgiving family games","TALES 150 conversation-card deck (all editions)","28,379","under 1% of ads","$0.65","$1.05"],
  ["dirty santa gifts for family","TALES 150 conversation-card deck (all editions)","28,255","under 1% of ads","$0.76","$0.52"],
  ["asmodee","TALES 150 conversation-card deck (all editions)","9,709","under 1% of ads","$0.87","$0.28"],
  ["friendsgiving games","TALES 150 conversation-card deck (all editions)","8,963","under 1% of ads","$0.35","$0.18"],
  ["couples gift","TALES 150 conversation-card deck (all editions)","47,913","under 1% of ads","$1.14","$0.16"],
  ["thanksgiving gifts for family","TALES 150 conversation-card deck (all editions)","25,064","under 1% of ads","$2.10","$0.16"],
  ["amazon games","TALES 150 conversation-card deck (all editions)","7,247","under 1% of ads","$0.97","$0.13"],
  ["hedbanz game","TALES 150 conversation-card deck (all editions)","14,311","under 1% of ads","$0.97","$0.12"],
  ["blood on the clocktower","TALES 150 conversation-card deck (all editions)","10,785","under 1% of ads","$0.35","$0.09"],
  ["cool things for teens","TALES 150 conversation-card deck (all editions)","9,455","under 1% of ads","$1.46","$0.08"],
  ["family party games","TALES 150 conversation-card deck (all editions)","13,305","under 1% of ads","$0.70","$0.06"],
  ["lcr dice game","TALES 150 conversation-card deck (all editions)","28,073","under 1% of ads","$0.56","$0.05"],
  ["mt cleverest game","TALES 150 conversation-card deck (all editions)","19,216","under 1% of ads","$0.57","$0.03"],
  ["+ 320 more small keywords, estimated from the 50 sampled above","TALES 150 conversation-card deck (all editions)","—","Sampled","—","$1244.09"],
];

/** What AD_KEYWORDS' spend column adds up to — the advertising line, unrounded. */
export const AD_KEYWORDS_TOTAL = 5188.79;
