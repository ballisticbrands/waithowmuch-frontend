/**
 * pelto — the Advertising section's tables.
 *
 * 🚨 GENERATED. waithowmuch-research skills/amazon-adspend-spy/scripts/
 * profile-tables.mjs from research/pelto/adspend.json (read 2026-12-01).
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
    "low": 858,
    "central": 1429,
    "high": 2143
  },
  "ratePct": {
    "low": 0.45,
    "central": 0.749,
    "high": 1.124
  },
  "products": [
    {
      "id": "survival-kit",
      "label": "Funny Survival Set (tin kit)",
      "price": 17.39,
      "monthlyUsd": {
        "low": 832,
        "central": 1386,
        "high": 2079
      },
      "ratePct": {
        "low": 0.532,
        "central": 0.886,
        "high": 1.328
      },
      "perUnit": 0.15
    },
    {
      "id": "bbq",
      "label": "BBQ rub / grill spice gift sets",
      "price": 14.86,
      "monthlyUsd": {
        "low": 26,
        "central": 43,
        "high": 64
      },
      "ratePct": {
        "low": 0.076,
        "central": 0.126,
        "high": 0.187
      },
      "perUnit": 0.02
    }
  ]
};

/** The 50 biggest keywords a listing of theirs ranks on (organic top 60, or an
 *  ad): Jungle Scout exact monthly searches, best positions, Amazon's own
 *  suggested exact bid (Jungle Scout's where Amazon gave none), and the
 *  modelled ad spend a month on that keyword. */
export const TOP_KEYWORDS = [
  ["white elephant gifts","3,273,856","#51","None","$1.67","$0"],
  ["white elephant gifts for adults","1,521,774","#35","None","$1.90","$0"],
  ["gifts for dad","1,266,723","#25","None","$3.38","$0"],
  ["mens stocking stuffers","1,234,044","#53","None","$0.89","$0"],
  ["dad gifts","906,797","#15","None","$1.73","$0"],
  ["gifts for him","800,625","#44","None","$1.71","$0"],
  ["christmas gifts for men","770,720","#34","None","$0.91","$0"],
  ["men stocking stuffers","491,389","#54","None","$0.75","$0"],
  ["dad christmas gifts","300,725","#16","None","$1.63","$0"],
  ["mens stocking stuffers adult","286,490","#36","None","$0.43","$0"],
  ["white elephant gifts funny","260,099","#39","None","$1.59","$0"],
  ["christmas gifts for dad","256,715","#20","None","$3.25","$0"],
  ["stocking stuffers men","235,452","#51","None","$0.75","$0"],
  ["gifts for dads","216,719","#21","None","$1.29","$0"],
  ["birthday gifts for men","211,880","#16","None","$1.54","$0"],
  ["gift for dad","202,472","#24","None seen","$1.32","$0"],
  ["gifts for husband","172,037","#36","None seen","$0.64","$0"],
  ["white elephant gift","170,587","#47","None seen","$0.70","$0"],
  ["gag gifts for men","167,705","#9","None seen","$1.46","$0"],
  ["christmas gift","142,421","#37","None seen","$1.00","$0"],
  ["funny","136,554","#40","None seen","$0.74","$0"],
  ["gag gift","135,455","#42","None seen","$0.75","$0"],
  ["funny gifts for men","134,217","#21","None seen","$1.52","$0"],
  ["funny christmas ornament","130,853","—","None","$0.60","$0"],
  ["the man with the bag","126,667","—","37% of ads","—","$0"],
  ["dad gift","122,766","#47","None seen","$1.63","$0"],
  ["dad gifts for christmas","115,006","#16","None seen","$1.72","$0"],
  ["sharting survival kit","105,402","#5","None","$0.69","$0"],
  ["christmas gifts for husband","105,292","#29","None seen","$0.48","$0"],
  ["man gifts","103,913","#40","None seen","$1.83","$0"],
  ["husband christmas gifts","101,056","#38","None seen","$0.51","$0"],
  ["dad birthday gift","98,220","#24","None seen","$0.95","$0"],
  ["christmas presents","92,892","#10","None seen","$0.62","$0"],
  ["brother gifts","92,765","#22","None seen","$0.63","$0"],
  ["unique gifts for men","87,809","#26","None seen","$0.51","$0"],
  ["boyfriend christmas gifts","83,571","#38","None seen","$0.59","$0"],
  ["christmas gift for dad","82,998","#12","None seen","$0.77","$0"],
  ["funny gag gifts","82,404","#39","14% of ads","$0.81","$286"],
  ["husband gifts","82,214","#47","None seen","$1.66","$0"],
  ["funny gift","81,030","#15","None seen","$0.95","$0"],
  ["gifts for brother","80,201","#23","None seen","$1.64","$0"],
  ["funny white elephant gifts for adults","75,835","#35","None seen","—","$0"],
  ["funny stocking stuffers","74,561","#33","None seen","$0.73","$0"],
  ["gifts for husband christmas","73,726","#43","None seen","$1.62","$0"],
  ["mens christmas gifts 2026","70,617","#18","None seen","$1.72","$0"],
  ["meat church seasoning","70,596","#35","None seen","$1.55","$0"],
  ["under 10 dollars","67,536","—","None","$0.71","$0"],
  ["mens stocking stuffers'","63,889","#45","None seen","—","$0"],
  ["novelty gifts","62,569","#54","None seen","$0.60","$0"],
  ["white elephant gifts for adults funny","62,507","—","14% of ads","—","$0"],
];

/** Every keyword an ad of theirs was seen on, biggest modelled spend first:
 *  keyword, product, searches a month, their ads, cost per click, modelled
 *  spend a month (to the cent, so the rows visibly add up to the total). */
export const AD_KEYWORDS = [
  ["funny gag gifts","Funny Survival Set (tin kit)","82,404","14% of ads","$0.81","$285.95"],
  ["gag gifts funny","Funny Survival Set (tin kit)","37,816","34% of ads","$0.59","$226.91"],
  ["yankee swap gifts","Funny Survival Set (tin kit)","33,171","20% of ads","$0.84","$166.35"],
  ["funny santa gifts","Funny Survival Set (tin kit)","14,845","34% of ads","$0.89","$134.17"],
  ["pranks for adults","Funny Survival Set (tin kit)","52,000","14% of ads","$0.52","$116.16"],
  ["funny mens gifts","Funny Survival Set (tin kit)","11,544","34% of ads","$0.75","$88.05"],
  ["gag gift box","Funny Survival Set (tin kit)","22,799","19% of ads","$0.50","$65.15"],
  ["fart","Funny Survival Set (tin kit)","31,568","10% of ads","$0.54","$49.45"],
  ["funny stuff","Funny Survival Set (tin kit)","21,090","14% of ads","$0.46","$41.62"],
  ["stupid stuff","Funny Survival Set (tin kit)","9,426","25% of ads","$0.57","$40.92"],
  ["funny white elephant","Funny Survival Set (tin kit)","9,988","19% of ads","$0.71","$40.51"],
  ["funny brother in law gifts","Funny Survival Set (tin kit)","3,362","25% of ads","$0.91","$23.37"],
  ["fart gifts","Funny Survival Set (tin kit)","5,905","18% of ads","$0.68","$22.20"],
  ["funny friend gifts","Funny Survival Set (tin kit)","5,433","14% of ads","$0.94","$21.88"],
  ["gag gofts","Funny Survival Set (tin kit)","7,917","19% of ads","$0.43","$19.50"],
  ["blues hog seasoning","BBQ rub / grill spice gift sets","1,414","19% of ads","$2.34","$18.39"],
  ["funny pranks","Funny Survival Set (tin kit)","4,009","25% of ads","$0.58","$17.73"],
  ["cheap gag gifts","Funny Survival Set (tin kit)","6,942","15% of ads","$0.56","$16.95"],
  ["dirty santa gift ideas","Funny Survival Set (tin kit)","3,198","14% of ads","$0.54","$7.42"],
  ["buffalo wild wings dry rub","BBQ rub / grill spice gift sets","628","14% of ads","$1.20","$3.16"],
  ["blues hog sweet and savory rub","BBQ rub / grill spice gift sets","450","21% of ads","$1.12","$3.13"],
  ["weber burger seasoning","BBQ rub / grill spice gift sets","450","14% of ads","$1.60","$3.00"],
  ["smoker seasonings and rubs","BBQ rub / grill spice gift sets","2,662","2% of ads","$1.96","$2.99"],
  ["traeger anything rub seasoning","BBQ rub / grill spice gift sets","366","14% of ads","$1.55","$2.35"],
  ["tfti bbq cajun honey rub seasoning","BBQ rub / grill spice gift sets","450","14% of ads","$1.21","$2.23"],
  ["traeger apple honey rub","BBQ rub / grill spice gift sets","251","19% of ads","$1.15","$1.67"],
  ["blackstone smash burger seasoning","BBQ rub / grill spice gift sets","450","8% of ads","$1.38","$1.50"],
  ["blue hog seasoning","BBQ rub / grill spice gift sets","1,410","1% of ads","$2.34","$1.19"],
  ["goat simulator","Funny Survival Set (tin kit)","5,202","2% of ads","$0.42","$1.10"],
  ["grill seasonings","BBQ rub / grill spice gift sets","2,556","1% of ads","$1.70","$0.85"],
  ["tex joy steak seasonings","BBQ rub / grill spice gift sets","448","4% of ads","$0.95","$0.47"],
  ["meat smoking gifts","BBQ rub / grill spice gift sets","2,033","under 1% of ads","$3.84","$0.44"],
  ["danny devito","Funny Survival Set (tin kit)","7,867","under 1% of ads","$0.51","$0.29"],
  ["miss vickie's smokehouse bbq","BBQ rub / grill spice gift sets","754","under 1% of ads","$2.10","$0.20"],
  ["lottery ticket","Funny Survival Set (tin kit)","3,760","under 1% of ads","$0.68","$0.18"],
  ["grilling spices","BBQ rub / grill spice gift sets","7,402","under 1% of ads","$2.51","$0.17"],
  ["famous dave's seasoning","BBQ rub / grill spice gift sets","450","1% of ads","$1.01","$0.17"],
  ["butt rub seasoning","BBQ rub / grill spice gift sets","1,895","under 1% of ads","$0.96","$0.13"],
  ["famous davis seasoning","BBQ rub / grill spice gift sets","450","1% of ads","$1.05","$0.13"],
  ["weber kc bbq dry rub","BBQ rub / grill spice gift sets","450","1% of ads","$1.15","$0.12"],
  ["weber garlic and herb seasoning","BBQ rub / grill spice gift sets","497","1% of ads","$1.26","$0.11"],
  ["gospel seasoning meat church","BBQ rub / grill spice gift sets","558","1% of ads","$0.92","$0.09"],
  ["thanksgiving turkey rub","BBQ rub / grill spice gift sets","687","under 1% of ads","$1.10","$0.08"],
  ["fathers day gifts spices","BBQ rub / grill spice gift sets","450","under 1% of ads","$1.27","$0.05"],
  ["meat rubs for smoking","BBQ rub / grill spice gift sets","1,360","under 1% of ads","$1.20","$0.03"],
  ["tony chachere's seasoning","BBQ rub / grill spice gift sets","729","under 1% of ads","$2.86","$0.03"],
  ["grill rubs","BBQ rub / grill spice gift sets","661","under 1% of ads","$3.22","$0.03"],
  ["weber spices","BBQ rub / grill spice gift sets","450","under 1% of ads","$1.32","$0.03"],
  ["spice sets for men gift","BBQ rub / grill spice gift sets","1,426","under 1% of ads","$2.31","$0.02"],
  ["grill spices and seasonings sets","BBQ rub / grill spice gift sets","817","under 1% of ads","$2.53","$0.02"],
  ["the grill father","BBQ rub / grill spice gift sets","450","under 1% of ads","$1.24","$0.02"],
  ["screaming goat toy","Funny Survival Set (tin kit)","6,456","under 1% of ads","$0.59","$0.01"],
  ["hot dog maker","Funny Survival Set (tin kit)","4,640","under 1% of ads","$0.61","$0.01"],
  ["fire & smoke society seasoning","BBQ rub / grill spice gift sets","1,365","under 1% of ads","$0.80","$0.01"],
  ["smoker spices","BBQ rub / grill spice gift sets","852","under 1% of ads","$1.46","$0.01"],
  ["flavortown","BBQ rub / grill spice gift sets","692","under 1% of ads","$0.45","$0.01"],
  ["el matador arrachera seasoning","BBQ rub / grill spice gift sets","450","under 1% of ads","$0.95","$0.01"],
  ["the man with the bag","Funny Survival Set (tin kit)","126,667","37% of ads","—","no bid, not priced"],
  ["white elephant gifts for adults funny","Funny Survival Set (tin kit)","62,507","14% of ads","—","no bid, not priced"],
  ["funny christmas gifts for adults","Funny Survival Set (tin kit)","29,946","14% of ads","—","no bid, not priced"],
  ["gag white elephant gift ideas","Funny Survival Set (tin kit)","20,823","19% of ads","—","no bid, not priced"],
  ["25 dollar secret santa gifts","Funny Survival Set (tin kit)","8,618","14% of ads","—","no bid, not priced"],
  ["dirty santa gifts for adults funny","Funny Survival Set (tin kit)","6,141","25% of ads","—","no bid, not priced"],
  ["gifts you didn't know you needed","Funny Survival Set (tin kit)","5,051","34% of ads","—","no bid, not priced"],
  ["funny dirty santa gifts for adults","Funny Survival Set (tin kit)","4,242","14% of ads","—","no bid, not priced"],
  ["prankster gifts for adults","Funny Survival Set (tin kit)","4,201","19% of ads","—","no bid, not priced"],
  ["mens gag gifts adult","Funny Survival Set (tin kit)","3,894","14% of ads","—","no bid, not priced"],
  ["secret santa gifts under 25","Funny Survival Set (tin kit)","3,572","14% of ads","—","no bid, not priced"],
  ["co worker gifts funny","Funny Survival Set (tin kit)","3,504","34% of ads","—","no bid, not priced"],
  ["rob your neighbor gift ideas","Funny Survival Set (tin kit)","3,384","19% of ads","—","no bid, not priced"],
  ["sweet and smoky rub","BBQ rub / grill spice gift sets","688","under 1% of ads","$1.16","$0.00"],
  ["durtty bird rub","BBQ rub / grill spice gift sets","450","under 1% of ads","$1.17","$0.00"],
  ["camping seasoning","BBQ rub / grill spice gift sets","450","under 1% of ads","$1.85","$0.00"],
];

/** What AD_KEYWORDS' spend column adds up to — the advertising line, unrounded. */
export const AD_KEYWORDS_TOTAL = 1428.72;
