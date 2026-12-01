/**
 * horl — the Advertising section's tables.
 *
 * 🚨 GENERATED. waithowmuch-research skills/amazon-adspend-spy/scripts/
 * profile-tables.mjs from research/horl/adspend.json (read 2026-12-01).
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
    "low": 7667,
    "central": 12744,
    "high": 18962
  },
  "ratePct": {
    "low": 1.008,
    "central": 1.676,
    "high": 2.494
  },
  "products": [
    {
      "id": "horl2",
      "label": "HORL 2 (Walnut, Oak, Pro)",
      "price": 138.87,
      "monthlyUsd": {
        "low": 7667,
        "central": 12744,
        "high": 18962
      },
      "ratePct": {
        "low": 1.453,
        "central": 2.415,
        "high": 3.593
      },
      "perUnit": 3.35
    },
    {
      "id": "horl3",
      "label": "HORL 3 (Walnut, Oak)",
      "price": 179,
      "monthlyUsd": {
        "low": 0,
        "central": 0,
        "high": 0
      },
      "ratePct": {
        "low": 0,
        "central": 0,
        "high": 0
      },
      "perUnit": 0
    }
  ]
};

/** The 50 biggest keywords a listing of theirs ranks on (organic top 60, or an
 *  ad): Jungle Scout exact monthly searches, best positions, Amazon's own
 *  suggested exact bid (Jungle Scout's where Amazon gave none), and the
 *  modelled ad spend a month on that keyword. */
export const TOP_KEYWORDS = [
  ["knife sharpener","1,535,175","#12","None","$2.35","$0"],
  ["kitchen gadgets","712,420","—","None","$2.82","$0"],
  ["knife sharpener electric","113,000","#51","None","$1.37","$0"],
  ["tumbler knife sharpener","98,050","#22","2% of ads","$2.14","$120"],
  ["knife sharpening kit","82,286","#41","None","$2.33","$0"],
  ["made","77,926","—","1% of ads","$1.94","$29"],
  ["rolling knife sharpener","66,440","#4","22% of ads","$2.56","$1,098"],
  ["knife sharpeners","57,158","#14","None","$1.51","$0"],
  ["global knives","55,982","—","None","$1.06","$0"],
  ["cheese knife","54,458","—","None","$4.17","$0"],
  ["afilador de cuchillos","50,911","#18","27% of ads","$1.90","$794"],
  ["sharpener","42,265","#12","15% of ads","$2.46","$453"],
  ["knife roll","32,761","#29","None","$2.11","$0"],
  ["horl knife sharpener","29,895","#1","52% of ads","$2.02","$935"],
  ["worksharp knife sharpener","26,505","#69","None","$3.56","$0"],
  ["sharpening stones for knives","25,204","#46","None seen","$2.41","$0"],
  ["leather strop","24,835","#72","25% of ads","$1.54","$292"],
  ["miyabi knives","24,620","—","None","$0.90","$0"],
  ["crocodile knife sharpener","23,954","#81","None","$1.20","$0"],
  ["knife sharpener kit","23,574","#22","None seen","$1.41","$0"],
  ["sushi knife","22,349","#58","None seen","$1.13","$0"],
  ["knife sharpening","20,147","#10","None","$1.54","$0"],
  ["knife magnet","19,988","—","None","$1.59","$0"],
  ["wet stones for sharpening knives","18,615","—","None","$1.53","$0"],
  ["afilador de cuchillos electrico","16,433","#58","None","$0.99","$0"],
  ["knife sharpeners for kitchen knives","16,118","#74","None","$1.38","$0"],
  ["hatori knife sharpener","16,087","#20","2% of ads","$2.12","$20"],
  ["rolling knife sharpener kit","15,778","#7","under 1% of ads","$2.10","under $1"],
  ["knife sharpner","15,513","#10","under 1% of ads","$1.78","$2"],
  ["blade sharpener","15,459","#22","None seen","$1.04","$0"],
  ["best knife sharpener","15,407","#10","None seen","$2.25","$0"],
  ["knives sharpener","14,907","#9","None seen","$1.13","$0"],
  ["diamond knife sharpener","14,188","#34","None seen","$2.16","$0"],
  ["tumblr knife sharpener","14,150","#9","1% of ads","$2.38","$8"],
  ["professional knife sharpener","13,697","#16","25% of ads","$2.22","$232"],
  ["electric knife sharpener for all knives","13,468","#42","None seen","—","$0"],
  ["knife sharpener'","11,886","#26","None seen","—","$0"],
  ["horl 3","11,719","#1","94% of ads","$1.13","$374"],
  ["axe sharpener","11,648","—","None","$1.35","$0"],
  ["kiwi knife","11,360","—","None","$2.49","$0"],
  ["knife-sharpener","11,168","#33","25% of ads","$2.35","$200"],
  ["knofe sharpener","11,070","#10","None","$1.93","$0"],
  ["piedra para afilar cuchillos","10,995","#38","None","$2.59","$0"],
  ["croco dial knife sharpener","10,737","#89","None","$2.70","$0"],
  ["hatori diamond rolling knife sharpener","10,586","#21","3% of ads","$3.18","$30"],
  ["hapstone knife sharpener","10,368","#81","under 1% of ads","$1.79","under $1"],
  ["chefs choice knife sharpener","9,867","#80","3% of ads","$2.59","$23"],
  ["knife sharpener set","9,848","#20","19% of ads","$1.86","$105"],
  ["strop","9,664","—","36% of ads","$0.77","$80"],
  ["tumbler pro knife sharpener","8,777","#22","1% of ads","$3.88","$9"],
];

/** Every keyword an ad of theirs was seen on, biggest modelled spend first:
 *  keyword, product, searches a month, their ads, cost per click, modelled
 *  spend a month (to the cent, so the rows visibly add up to the total). */
export const AD_KEYWORDS = [
  ["rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","66,440","22% of ads","$2.56","$1098.08"],
  ["horl knife sharpener","HORL 2 (Walnut, Oak, Pro)","29,895","52% of ads","$2.02","$934.80"],
  ["afilador de cuchillos","HORL 2 (Walnut, Oak, Pro)","50,911","27% of ads","$1.90","$794.26"],
  ["sharpener","HORL 2 (Walnut, Oak, Pro)","42,265","15% of ads","$2.46","$453.21"],
  ["roller knife sharpener","HORL 2 (Walnut, Oak, Pro)","6,533","78% of ads","$2.84","$435.72"],
  ["horl 3","HORL 2 (Walnut, Oak, Pro)","11,719","94% of ads","$1.13","$374.11"],
  ["knife sharpener rolling","HORL 2 (Walnut, Oak, Pro)","2,148","79% of ads","$5.95","$301.02"],
  ["leather strop","HORL 2 (Walnut, Oak, Pro)","24,835","25% of ads","$1.54","$291.55"],
  ["horl","HORL 2 (Walnut, Oak, Pro)","8,419","94% of ads","$1.18","$281.22"],
  ["knife sharpener roller","HORL 2 (Walnut, Oak, Pro)","6,790","83% of ads","$1.65","$278.66"],
  ["rolling sharpener","HORL 2 (Walnut, Oak, Pro)","7,672","47% of ads","$2.51","$271.81"],
  ["professional knife sharpener","HORL 2 (Walnut, Oak, Pro)","13,697","25% of ads","$2.22","$231.80"],
  ["rada knife sharpener","HORL 2 (Walnut, Oak, Pro)","4,442","63% of ads","$2.54","$212.50"],
  ["fixed angle knife sharpener","HORL 2 (Walnut, Oak, Pro)","4,738","78% of ads","$1.84","$204.73"],
  ["knife-sharpener","HORL 2 (Walnut, Oak, Pro)","11,168","25% of ads","$2.35","$199.91"],
  ["horl 3 pro","HORL 2 (Walnut, Oak, Pro)","5,507","97% of ads","$1.10","$175.52"],
  ["knife sharper","HORL 2 (Walnut, Oak, Pro)","7,574","26% of ads","$2.40","$140.59"],
  ["leather strop for knife sharpening","HORL 2 (Walnut, Oak, Pro)","8,090","34% of ads","$1.50","$123.63"],
  ["tumbler knife sharpener","HORL 2 (Walnut, Oak, Pro)","98,050","2% of ads","$2.14","$120.23"],
  ["rolling knife sharpeners","HORL 2 (Walnut, Oak, Pro)","2,626","33% of ads","$4.02","$105.21"],
  ["knife sharpener set","HORL 2 (Walnut, Oak, Pro)","9,848","19% of ads","$1.86","$104.63"],
  ["german knife sharpener","HORL 2 (Walnut, Oak, Pro)","623","83% of ads","$5.57","$86.31"],
  ["horl 3 knife sharpener","HORL 2 (Walnut, Oak, Pro)","4,707","57% of ads","$1.06","$85.24"],
  ["strop","HORL 2 (Walnut, Oak, Pro)","9,664","36% of ads","$0.77","$80.08"],
  ["horl 2","HORL 2 (Walnut, Oak, Pro)","2,249","100% of ads","$1.10","$74.17"],
  ["15 degree knife sharpener","HORL 2 (Walnut, Oak, Pro)","3,191","42% of ads","$1.77","$70.66"],
  ["roller knife sharpener kit","HORL 2 (Walnut, Oak, Pro)","2,410","49% of ads","$1.90","$66.76"],
  ["best knife sharpener 2026","HORL 2 (Walnut, Oak, Pro)","5,350","16% of ads","$2.51","$65.38"],
  ["knife sharpen","HORL 2 (Walnut, Oak, Pro)","1,852","36% of ads","$2.91","$58.30"],
  ["￼knife sharpener","HORL 2 (Walnut, Oak, Pro)","7,230","11% of ads","$2.35","$57.29"],
  ["chefs choice trizor xv 15 knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,861","24% of ads","$4.18","$55.64"],
  ["rolling sharpener for knives","HORL 2 (Walnut, Oak, Pro)","2,422","59% of ads","$2.01","$51.69"],
  ["chef knife sharpener","HORL 2 (Walnut, Oak, Pro)","5,348","14% of ads","$2.07","$47.49"],
  ["knife strop","HORL 2 (Walnut, Oak, Pro)","4,345","15% of ads","$2.33","$44.43"],
  ["best kitchen knife sharpener","HORL 2 (Walnut, Oak, Pro)","2,194","25% of ads","$2.70","$43.75"],
  ["sharpeners","HORL 2 (Walnut, Oak, Pro)","3,428","16% of ads","$2.46","$41.06"],
  ["horl 3 rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,835","71% of ads","$1.03","$40.18"],
  ["knife sharperner","HORL 2 (Walnut, Oak, Pro)","2,932","14% of ads","$3.11","$39.64"],
  ["high end knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,895","25% of ads","$2.59","$37.38"],
  ["horl3","HORL 2 (Walnut, Oak, Pro)","991","95% of ads","$1.24","$35.19"],
  ["knife sharpener horl","HORL 2 (Walnut, Oak, Pro)","1,163","72% of ads","$1.32","$33.21"],
  ["afilar cuchillos","HORL 2 (Walnut, Oak, Pro)","1,067","36% of ads","$2.62","$30.41"],
  ["hatori diamond rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","10,586","3% of ads","$3.18","$30.40"],
  ["sharpening","HORL 2 (Walnut, Oak, Pro)","2,942","16% of ads","$2.03","$29.08"],
  ["made","HORL 2 (Walnut, Oak, Pro)","77,926","1% of ads","$1.94","$28.57"],
  ["horl 3 accessories","HORL 2 (Walnut, Oak, Pro)","969","98% of ads","$0.97","$27.51"],
  ["knife sharpening tool","HORL 2 (Walnut, Oak, Pro)","2,026","27% of ads","$1.57","$26.12"],
  ["horl rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","851","54% of ads","$1.68","$23.08"],
  ["horl 3 pro knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,390","52% of ads","$1.06","$22.96"],
  ["chefs choice knife sharpener","HORL 2 (Walnut, Oak, Pro)","9,867","3% of ads","$2.59","$22.54"],
  ["wood carving knife sharpener","HORL 2 (Walnut, Oak, Pro)","860","37% of ads","$2.31","$21.92"],
  ["hattori knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,494","26% of ads","$1.80","$21.28"],
  ["kleva sharp knife sharpener","HORL 2 (Walnut, Oak, Pro)","450","59% of ads","$2.59","$20.71"],
  ["professional knife sharpener for chefs","HORL 2 (Walnut, Oak, Pro)","741","34% of ads","$2.61","$19.64"],
  ["hatori knife sharpener","HORL 2 (Walnut, Oak, Pro)","16,087","2% of ads","$2.12","$19.54"],
  ["horl knife sharpener 3","HORL 2 (Walnut, Oak, Pro)","647","74% of ads","$1.35","$19.30"],
  ["horl 3 pro rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","581","52% of ads","$2.06","$18.83"],
  ["horl 3 cruise","HORL 2 (Walnut, Oak, Pro)","540","95% of ads","$0.98","$15.03"],
  ["horl 2 knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,334","34% of ads","$0.97","$13.38"],
  ["easy knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,827","26% of ads","$0.94","$13.31"],
  ["horl 3 discs","HORL 2 (Walnut, Oak, Pro)","450","100% of ads","$0.98","$13.23"],
  ["horl 2 pro","HORL 2 (Walnut, Oak, Pro)","508","94% of ads","$0.87","$12.49"],
  ["knife sharpener professional","HORL 2 (Walnut, Oak, Pro)","1,117","14% of ads","$2.43","$11.64"],
  ["sharpening kit","HORL 2 (Walnut, Oak, Pro)","1,327","21% of ads","$1.36","$11.37"],
  ["knife sharpeners best","HORL 2 (Walnut, Oak, Pro)","1,352","25% of ads","$1.05","$10.81"],
  ["horl sharpener","HORL 2 (Walnut, Oak, Pro)","535","72% of ads","$0.83","$9.53"],
  ["hone rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","401","15% of ads","$5.05","$9.05"],
  ["horl strop","HORL 2 (Walnut, Oak, Pro)","343","100% of ads","$0.85","$8.74"],
  ["tumbler pro knife sharpener","HORL 2 (Walnut, Oak, Pro)","8,777","1% of ads","$3.88","$8.58"],
  ["horl 3 cruise knife sharpener","HORL 2 (Walnut, Oak, Pro)","328","78% of ads","$1.08","$8.25"],
  ["tumblr knife sharpener","HORL 2 (Walnut, Oak, Pro)","14,150","1% of ads","$2.38","$8.18"],
  ["horl pro","HORL 2 (Walnut, Oak, Pro)","341","96% of ads","$0.80","$7.82"],
  ["afilador de cuchillos profesional","HORL 2 (Walnut, Oak, Pro)","8,642","1% of ads","$2.51","$7.81"],
  ["horl 2 rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","731","36% of ads","$0.96","$7.55"],
  ["3 count professional kitchen knife sharpener","HORL 2 (Walnut, Oak, Pro)","450","19% of ads","$2.82","$7.31"],
  ["horl2","HORL 2 (Walnut, Oak, Pro)","316","91% of ads","$0.79","$6.82"],
  ["workshop knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,797","4% of ads","$2.56","$6.00"],
  ["novara knife sharpener","HORL 2 (Walnut, Oak, Pro)","450","25% of ads","$1.77","$5.87"],
  ["rolling","HORL 2 (Walnut, Oak, Pro)","3,693","1% of ads","$3.10","$4.88"],
  ["highest rated knife sharpener","HORL 2 (Walnut, Oak, Pro)","3,957","1% of ads","$2.81","$4.77"],
  ["rolling knife sharpener horl","HORL 2 (Walnut, Oak, Pro)","371","34% of ads","$0.91","$3.49"],
  ["tumbler knife sharpener pro","HORL 2 (Walnut, Oak, Pro)","5,758","1% of ads","$3.00","$3.11"],
  ["horl leather strop","HORL 2 (Walnut, Oak, Pro)","269","39% of ads","$0.86","$2.71"],
  ["horl 2 walnut rolling knife sharpener","HORL 2 (Walnut, Oak, Pro)","210","34% of ads","$0.99","$2.15"],
  ["dalstrong knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,579","2% of ads","$2.31","$1.84"],
  ["knife sharpner","HORL 2 (Walnut, Oak, Pro)","15,513","under 1% of ads","$1.78","$1.57"],
  ["amoladora de cuchillos de cocina","HORL 2 (Walnut, Oak, Pro)","3,552","1% of ads","$2.58","$1.51"],
  ["revivablade pro- multi tool blade sharpener","HORL 2 (Walnut, Oak, Pro)","450","9% of ads","$1.20","$1.42"],
  ["simple knife sharpener","HORL 2 (Walnut, Oak, Pro)","715","2% of ads","$2.53","$1.17"],
  ["diamond carbon steel knife sharpener","HORL 2 (Walnut, Oak, Pro)","1,365","1% of ads","$2.51","$1.08"],
  ["angle knife sharpener","HORL 2 (Walnut, Oak, Pro)","636","2% of ads","$2.78","$1.01"],
  ["sharpening puck","HORL 2 (Walnut, Oak, Pro)","2,449","under 1% of ads","$2.69","$0.87"],
  ["hapstone knife sharpener","HORL 2 (Walnut, Oak, Pro)","10,368","under 1% of ads","$1.79","$0.67"],
  ["knife sharpener magnetic","HORL 2 (Walnut, Oak, Pro)","400","2% of ads","$2.31","$0.54"],
  ["portable precision knife sharpener","HORL 2 (Walnut, Oak, Pro)","450","1% of ads","$2.21","$0.38"],
  ["knife sharpener as seen on tv","HORL 2 (Walnut, Oak, Pro)","258","1% of ads","$2.54","$0.28"],
  ["worksharp precision adjust elite","HORL 2 (Walnut, Oak, Pro)","2,807","under 1% of ads","$8.60","$0.22"],
  ["rolling knife sharpener kit","HORL 2 (Walnut, Oak, Pro)","15,778","under 1% of ads","$2.10","$0.10"],
  ["smiths knife sharpener","HORL 3 (Walnut, Oak)","6,535","under 1% of ads","$0.97","$0.08"],
  ["tsprof sharpening system","HORL 2 (Walnut, Oak, Pro)","1,597","under 1% of ads","$1.05","$0.01"],
  ["horl3 knife sharpener","HORL 2 (Walnut, Oak, Pro)","640","under 1% of ads","$1.31","$0.01"],
  ["cheefarcut knife sharpener","HORL 2 (Walnut, Oak, Pro)","342","under 1% of ads","$2.34","$0.00"],
  ["+ 460 more small keywords, estimated from the 30 sampled above","HORL 2 (Walnut, Oak, Pro)","—","Sampled","—","$3878.06"],
  ["+ 310 more small keywords, estimated from the 20 sampled above","HORL 3 (Walnut, Oak)","—","Sampled","—","$0.00"],
];

/** What AD_KEYWORDS' spend column adds up to — the advertising line, unrounded. */
export const AD_KEYWORDS_TOTAL = 12743.63;
