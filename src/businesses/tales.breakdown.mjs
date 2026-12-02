/* GENERATED from research/tales/keepa (Nov 2026 month-end badges x each listing's November average buy-box price, keepa/price-history.json; was x today's price until 2026-12-03) - bucket photos uploaded 2026-12-01. */
const BUCKET = 'https://storage.googleapis.com/verifiedmargins/products/tales/';
const PHOTOS = {
  "B0DMTRVWLH": "92ad451777d4143109b81b9bfce47c934f9c6076a249f1cb5064bb94b668a3ba",
  "B0DNLVKGJC": "ee968c459a3b484bef462da76053cbea1850e18d8fe1944451f7394e37b43dcc",
  "B0DT3P6M5Q": "ff95ca9c85c7f56157b16bb0032c04ea0cad53698f54d4267a8860fcd79276a2",
  "B0FBQR3SZF": "36a9c494909a82f6ee6c0b6bbe7792b503a685f104d1bcd1543cda4d4bcb5e11",
  "B0FT6TY91F": "7a5a9668f5952e132632a29f6f5bedab55f81e28cec7495beabc4709cba932be",
  "B0FT6W6RTD": "80581c681346402f24f1ea42aff4a840e35206551ca0bab8813de51e33155ad0",
  "B0FT71Q8G6": "3bf0ec855e71bca8d921c21d1f83d471792ff8a221046899acd4fcf2e02c1c3e",
  "B0HFLB5NH8": "353fec47be8bb1c8b9c014b930577880c23975d67a40fbdef9589b26792809ad",
  "B0HFLG3HLS": "143b7b4d2503dd7802cffc24cd8997361e7a192b1c264b97bd997776cef0adf3",
  "B0HFLKWNC7": "ba220a56e32577443a3792c64d59bcaf24a2e5412cc24e17eb0a5207cc136713",
  "B0HFLPVG98": "923d9ea48aae31e6144e5855ea9a5e8ca4b33549271704b7b39bb5e0aa5325e4",
  "B0HFLQL14Z": "ee631aaaccfbb5c59951bda79445286e56dc04c7c020b5d3b454bd992db7eece",
  "B0HFM75F28": "4922c8856458e8dd7432948bdad75f70f1f9192104f5273a52df1f2e3c5f55a2"
};
export const talesPhoto = (asin) => PHOTOS[asin] && `${BUCKET}${PHOTOS[asin]}.jpg`;
export const TALES_BREAKDOWN = [
  { name: "TALES 150 Conversation Cards, Family Edition", asin: 'B0DT3P6M5Q', listed: '2025-01-15', sold: 20000, price: 36.83, revenue: 736600.0, image: talesPhoto('B0DT3P6M5Q') },
  { name: "TALES 150 Conversation Cards, Kids Edition", asin: 'B0FT71Q8G6', listed: '2025-09-29', sold: 6000, price: 35.40, revenue: 212400.0, image: talesPhoto('B0FT71Q8G6') },
  { name: "TALES 150 Conversation Cards, Family Edition, Volume 2", asin: 'B0HFLG3HLS', listed: '2026-08-24', sold: 6000, price: 34.68, revenue: 208080.0, image: talesPhoto('B0HFLG3HLS') },
  { name: "TALES 150 Conversation Cards, Couples Edition", asin: 'B0DMTRVWLH', listed: '2024-11-12', sold: 5000, price: 35.40, revenue: 177000.0, image: talesPhoto('B0DMTRVWLH') },
  { name: "TALES 150 Conversation Cards, Friends Edition", asin: 'B0FT6TY91F', listed: '2025-09-29', sold: 3000, price: 35.40, revenue: 106200.0, image: talesPhoto('B0FT6TY91F') },
  { name: "TALES 150 Conversation Cards, Teens Edition", asin: 'B0FT6W6RTD', listed: '2025-09-29', sold: 3000, price: 35.40, revenue: 106200.0, image: talesPhoto('B0FT6W6RTD') },
  { name: "TALES 150 Conversation Cards, Life Story Edition", asin: 'B0DNLVKGJC', listed: '2024-11-19', sold: 1000, price: 35.40, revenue: 35400.0, image: talesPhoto('B0DNLVKGJC') },
  { name: "TALES 150 Conversation Cards, Couples Edition, Volume 2", asin: 'B0HFLB5NH8', listed: '2026-08-24', sold: 500, price: 39.00, revenue: 19500.0, image: talesPhoto('B0HFLB5NH8') },
  { name: "TALES 150 Conversation Cards, Movies & TV Debates", asin: 'B0HFM75F28', listed: '2026-08-24', sold: 300, price: 30.32, revenue: 9096.0, image: talesPhoto('B0HFM75F28') },
  { name: "TALES 150 Conversation Cards, Women's Edition", asin: 'B0HFLPVG98', listed: '2026-08-24', sold: 200, price: 35.70, revenue: 7140.0, image: talesPhoto('B0HFLPVG98') },
  { name: "TALES 150 Conversation Cards, Sports Debates", asin: 'B0HFLQL14Z', listed: '2026-08-24', sold: 100, price: 30.32, revenue: 3032.0, image: talesPhoto('B0HFLQL14Z') },
  { name: "TALES 150 Conversation Cards, Music Debates", asin: 'B0HFLKWNC7', listed: '2026-08-24', sold: 100, price: 30.32, revenue: 3032.0, image: talesPhoto('B0HFLKWNC7') },
  { name: "TALES 150 Conversation Cards, Life Story Original", asin: 'B0FBQR3SZF', listed: '2025-06-03', sold: 50, price: 29.99, revenue: 1499.5, image: talesPhoto('B0FBQR3SZF') },
];
