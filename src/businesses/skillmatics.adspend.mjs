/**
 * skillmatics — the Advertising section's tables.
 *
 * 🚨 GENERATED. waithowmuch-research skills/amazon-adspend-spy/scripts/
 * profile-tables.mjs from research/skillmatics/adspend.json (read 2026-12-01).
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
    "low": 6796,
    "central": 11116,
    "high": 16380
  },
  "ratePct": {
    "low": 0.272,
    "central": 0.444,
    "high": 0.655
  },
  "products": [
    {
      "id": "snip-snip",
      "label": "Snip Snip",
      "price": 21.68,
      "monthlyUsd": {
        "low": 3716,
        "central": 5983,
        "high": 8680
      },
      "ratePct": {
        "low": 0.451,
        "central": 0.726,
        "high": 1.054
      },
      "perUnit": 0.16
    },
    {
      "id": "search-and-write",
      "label": "Search and Find / I Can Write",
      "price": 34.65,
      "monthlyUsd": {
        "low": 1147,
        "central": 1912,
        "high": 2868
      },
      "ratePct": {
        "low": 0.107,
        "central": 0.178,
        "high": 0.267
      },
      "perUnit": 0.06
    },
    {
      "id": "poke-in-art",
      "label": "Poke-in Art",
      "price": 23.34,
      "monthlyUsd": {
        "low": 1933,
        "central": 3221,
        "high": 4832
      },
      "ratePct": {
        "low": 0.32,
        "central": 0.533,
        "high": 0.799
      },
      "perUnit": 0.12
    }
  ]
};

/** The 50 biggest keywords a listing of theirs ranks on (organic top 60, or an
 *  ad): Jungle Scout exact monthly searches, best positions, Amazon's own
 *  suggested exact bid (Jungle Scout's where Amazon gave none), and the
 *  modelled ad spend a month on that keyword. */
export const TOP_KEYWORDS = [
  ["paw patrol","2,171,618","#28","under 1% of ads","$1.13","$22"],
  ["stocking stuffers for kids","2,157,575","#39","None","$0.79","$0"],
  ["paw patrol toys","1,433,128","#23","None","$1.22","$0"],
  ["bluey toys","1,045,247","#45","None","$1.13","$0"],
  ["disney","631,182","#13","None","$1.55","$0"],
  ["toddler stocking stuffers","529,701","#28","None","$0.80","$0"],
  ["diy squishy making kits","498,635","#47","None","$1.81","$0"],
  ["toys for 3 year old girl","472,888","#55","None","$0.85","$0"],
  ["kids stocking stuffers","422,406","#50","None","$0.80","$0"],
  ["crafts for kids ages 8-12","369,051","#46","None","$1.90","$0"],
  ["kids games","365,788","#75","None","$0.63","$0"],
  ["arts and crafts for kids ages 8-12","354,895","#53","None","$2.28","$0"],
  ["craft kits","349,046","#42","None","$0.51","$0"],
  ["gifts for 6 year old girl","340,078","#52","None","$0.77","$0"],
  ["puzzles for kids ages 3-5","318,418","#39","None","$0.60","$0"],
  ["5 year old girl gifts","301,337","#60","None seen","$1.14","$0"],
  ["6 year old girl gifts","299,935","#47","None seen","$2.27","$0"],
  ["board games for kids 4-6","296,067","#52","None seen","—","$0"],
  ["4 year old girl toys","285,736","#33","None seen","$0.90","$0"],
  ["unicorn","275,659","#41","None seen","$1.22","$0"],
  ["crafts for kids ages 4-8","267,278","#9","under 1% of ads","$1.13","$32"],
  ["art kit","266,613","#45","None seen","$1.45","$0"],
  ["frozen toys","265,345","#37","None seen","$1.42","$0"],
  ["gifts for 4 year old girl","258,426","#44","None seen","—","$0"],
  ["princess toys","258,136","#8","None seen","$1.46","$0"],
  ["preschool toys","253,804","#60","None seen","$3.21","$0"],
  ["punch needle kit","248,096","#60","None seen","$0.99","$0"],
  ["disney princess toys","247,029","#10","None seen","$1.38","$0"],
  ["arts and crafts","246,748","#38","None seen","$0.67","$0"],
  ["playdough","241,520","#36","None seen","$0.57","$0"],
  ["disney princess","235,168","#13","None seen","$1.46","$0"],
  ["art","234,615","#35","None seen","—","$0"],
  ["7 year old girl gifts","232,010","#60","None seen","$1.60","$0"],
  ["arts and crafts for kids 4-6","222,586","#8","None","$1.12","$0"],
  ["kinetic sand kit","216,503","—","None","$1.30","$0"],
  ["arts and crafts for kids ages 6-8","214,075","#25","None seen","—","$0"],
  ["stocking stuffers for toddlers","213,960","#32","None seen","$0.79","$0"],
  ["montessori toys for 3 year old","206,768","#36","None seen","$2.11","$0"],
  ["toddler toys 3-4","206,340","#42","None seen","—","$0"],
  ["gifts for 5 year old girls","206,031","#31","None seen","$1.17","$0"],
  ["3 year old girl birthday gift","205,041","#48","None seen","—","$0"],
  ["toys for 4 year old girls","203,893","#45","None seen","—","$0"],
  ["kids crafts","202,999","#33","None seen","$0.84","$0"],
  ["legos for toddlers 3-5","202,572","#95","None","$1.06","$0"],
  ["5 year old girl birthday gift","201,767","#44","under 1% of ads","$1.15","$1"],
  ["felt","199,816","#53","None seen","—","$0"],
  ["girls gifts","188,960","#60","None seen","$1.47","$0"],
  ["gifts for 3 year old girl","187,922","#55","None seen","—","$0"],
  ["toddler stocking stuffers 2 year old","181,775","#38","None seen","—","$0"],
  ["4 year old girl gifts","181,226","#37","None seen","$0.41","$0"],
];

/** Every keyword an ad of theirs was seen on, biggest modelled spend first:
 *  keyword, product, searches a month, their ads, cost per click, modelled
 *  spend a month (to the cent, so the rows visibly add up to the total). */
export const AD_KEYWORDS = [
  ["toddler crafts","Snip Snip","89,102","37% of ads","$1.69","$1656.11"],
  ["toddler arts and crafts","Snip Snip","74,449","25% of ads","$1.75","$993.95"],
  ["color wonder","Poke-in Art","50,090","22% of ads","$1.55","$504.73"],
  ["aqua puffs","Poke-in Art","21,647","36% of ads","$1.78","$414.41"],
  ["poke","Poke-in Art","64,601","9% of ads","$1.78","$314.61"],
  ["princess lego","Search and Find / I Can Write","15,216","33% of ads","$1.46","$219.53"],
  ["toddler games ages 3-5","Snip Snip","48,337","19% of ads","$0.77","$215.28"],
  ["art kits for kids 4-6","Snip Snip","42,426","15% of ads","$0.89","$164.59"],
  ["crafts for toddlers","Snip Snip","17,673","27% of ads","$1.02","$148.02"],
  ["educational toys for 3 year old girl","Search and Find / I Can Write","16,531","26% of ads","$1.03","$131.94"],
  ["crafts for 5 year old girls","Snip Snip","37,100","14% of ads","$0.71","$112.84"],
  ["crafts for 4 year old girls","Snip Snip","20,623","34% of ads","$0.73","$112.63"],
  ["3 year old girl stocking stuffers","Snip Snip","11,035","34% of ads","$0.79","$88.71"],
  ["crafts for boys","Snip Snip","31,353","14% of ads","$0.63","$84.74"],
  ["toddler toy sensory","Snip Snip","18,071","14% of ads","$0.93","$72.90"],
  ["5 year old stocking stuffers girl","Snip Snip","10,119","19% of ads","$0.78","$45.34"],
  ["arts and craft","Snip Snip","15,282","14% of ads","$0.67","$42.48"],
  ["stem toys for 3+ year old","Snip Snip","40,339","3% of ads","$1.07","$33.93"],
  ["crafts for kids ages 4-8","Snip Snip","267,278","under 1% of ads","$1.13","$31.71"],
  ["kids art","Snip Snip","60,669","2% of ads","$0.74","$26.13"],
  ["gift for 7 + year old girl","Poke-in Art","34,554","1% of ads","$2.04","$22.84"],
  ["toddler girl gifts","Snip Snip","178,097","1% of ads","$0.71","$22.76"],
  ["paw patrol","Snip Snip","2,171,618","under 1% of ads","$1.13","$22.09"],
  ["toddler scissors","Snip Snip","35,315","2% of ads","$0.92","$19.49"],
  ["kids craft kit","Snip Snip","23,503","2% of ads","$0.91","$13.92"],
  ["crayola art set","Poke-in Art","23,164","2% of ads","$1.07","$12.49"],
  ["polly pockets for girls 3-5","Search and Find / I Can Write","75,904","under 1% of ads","$1.16","$12.15"],
  ["kids arts and crafts","Snip Snip","97,302","under 1% of ads","$0.84","$11.52"],
  ["spirograph for kids ages 4-8","Poke-in Art","19,408","1% of ads","$1.94","$9.04"],
  ["search and find books for kids 3-5","Search and Find / I Can Write","43,063","under 1% of ads","$1.46","$8.49"],
  ["scratch art for kids","Search and Find / I Can Write","33,344","under 1% of ads","$1.88","$8.46"],
  ["art kit for kids","Snip Snip","36,986","1% of ads","$0.62","$6.40"],
  ["puff markers 3d art kids","Poke-in Art","15,785","1% of ads","$1.42","$6.39"],
  ["pokemon toys for kids 6-8","Poke-in Art","83,676","under 1% of ads","$1.73","$5.21"],
  ["activity books for kids ages 6-8","Snip Snip","48,967","under 1% of ads","$0.90","$4.50"],
  ["childrens toys ages 3-5","Snip Snip","10,762","1% of ads","$0.94","$4.28"],
  ["etch a sketch","Poke-in Art","92,457","under 1% of ads","$1.55","$3.87"],
  ["gifts for 5 yr old girls","Search and Find / I Can Write","9,773","1% of ads","$1.35","$3.17"],
  ["4 yr old girl toys","Snip Snip","27,241","under 1% of ads","$1.09","$3.03"],
  ["5 year old learning toys","Snip Snip","10,857","1% of ads","$0.86","$2.97"],
  ["melissa and doug stamps","Poke-in Art","13,120","1% of ads","$0.64","$2.75"],
  ["arts and crafts for kids","Snip Snip","23,391","under 1% of ads","$1.03","$2.53"],
  ["christmas gifts for 3 year old girl","Snip Snip","41,022","under 1% of ads","$0.78","$2.40"],
  ["4 year old christmas gifts","Search and Find / I Can Write","13,248","under 1% of ads","$1.20","$2.15"],
  ["toddler art","Snip Snip","44,654","under 1% of ads","$0.81","$2.06"],
  ["craft box for kids ages 4-8","Snip Snip","10,507","1% of ads","$0.66","$1.73"],
  ["mickey mouse clubhouse toys","Snip Snip","100,594","under 1% of ads","$0.35","$1.58"],
  ["5 year old girl birthday gift","Search and Find / I Can Write","201,767","under 1% of ads","$1.15","$1.39"],
  ["toddler arts and crafts 2 years","Snip Snip","10,908","under 1% of ads","$0.87","$1.28"],
  ["christmas gifts for 4 year old girl","Snip Snip","38,955","under 1% of ads","$0.81","$1.14"],
  ["clearance toys","Poke-in Art","137,828","under 1% of ads","$0.88","$1.09"],
  ["learning resources 3+ year old","Snip Snip","14,614","under 1% of ads","$0.86","$1.02"],
  ["tonies princess","Search and Find / I Can Write","10,732","under 1% of ads","$1.47","$0.90"],
  ["kids arts and crafts ages 4-8","Snip Snip","22,261","under 1% of ads","$1.21","$0.65"],
  ["5 year old christmas gifts girl","Search and Find / I Can Write","37,113","under 1% of ads","$1.15","$0.64"],
  ["girl crafts","Snip Snip","26,891","under 1% of ads","$0.64","$0.57"],
  ["stem toys for 5+ year old","Snip Snip","50,244","under 1% of ads","$0.94","$0.43"],
  ["girl christmas gifts age 6-8","Poke-in Art","12,006","under 1% of ads","$1.59","$0.40"],
  ["top ten gifts for 5 year old girls","Search and Find / I Can Write","11,281","under 1% of ads","$1.03","$0.38"],
  ["4 year old christmas gifts girl","Snip Snip","38,796","under 1% of ads","$0.79","$0.28"],
  ["magic jellykins","Poke-in Art","23,726","under 1% of ads","$0.52","$0.26"],
  ["kids paint by number","Poke-in Art","20,313","under 1% of ads","$1.27","$0.23"],
  ["fun gifts","Poke-in Art","58,003","under 1% of ads","$1.21","$0.21"],
  ["best gifts for 4 year old girls","Snip Snip","12,558","under 1% of ads","$1.09","$0.21"],
  ["art supplies for kids 6-8","Snip Snip","92,508","under 1% of ads","$0.71","$0.20"],
  ["art easel for kids 2-4","Poke-in Art","48,815","under 1% of ads","$1.36","$0.20"],
  ["learning toys for 4 year old","Snip Snip","58,176","under 1% of ads","$0.90","$0.16"],
  ["princesses","Search and Find / I Can Write","10,084","under 1% of ads","$1.49","$0.14"],
  ["toddler boy gift","Snip Snip","23,167","under 1% of ads","$0.51","$0.11"],
  ["kids craft supplies","Snip Snip","39,359","under 1% of ads","$0.66","$0.08"],
  ["4 yr old girl gifts","Snip Snip","16,325","under 1% of ads","$1.08","$0.05"],
  ["stocking stuffers 4 year old boy","Snip Snip","10,746","under 1% of ads","$0.79","$0.03"],
  ["+ 93 more small keywords, estimated from the 22 sampled above","Snip Snip","—","Sampled","—","$2026.13"],
  ["+ 51 more small keywords, estimated from the 12 sampled above","Search and Find / I Can Write","—","Sampled","—","$1522.39"],
  ["+ 69 more small keywords, estimated from the 16 sampled above","Poke-in Art","—","Sampled","—","$1922.48"],
];

/** What AD_KEYWORDS' spend column adds up to — the advertising line, unrounded. */
export const AD_KEYWORDS_TOTAL = 11115.9;
