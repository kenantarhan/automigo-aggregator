import fetch from "node-fetch";
import { parseStringPromise } from "xml2js";

export async function fetchOffers() {
  const SOURCES = [
    {
      name: "otomoto",
      url: "https://gist.githubusercontent.com/kenantarhan/8e8b6fb797a16e9918ca4be5330f174a/raw/bf442284f4f8ebc0418f1e163807100cd9f6b9b9/otomoto-feed.xml",
      type: "xml",
    },
    {
      name: "olx",
      url: "https://gist.githubusercontent.com/kenantarhan/30c5db1ddea4e2394de12ceaf46fcc33/raw/ec684ae6eb5693cabfd98d4e8b8c38d4205caf82/olx-feed.json",
      type: "json",
    },
  ];

  const results = [];

  for (const src of SOURCES) {
    console.log(`📡 Fetching ${src.name}...`);
    const res = await fetch(src.url);
    if (!res.ok) throw new Error(`Failed to fetch ${src.name}: ${res.status}`);
    if (src.type === "json") {
      const data = await res.json();
      results.push(...(data.offers ?? []));
    } else {
      const xml = await res.text();
      const parsed = await parseStringPromise(xml);
      const offers = parsed.offers.offer.map((o) => ({
        id: o.id?.[0],
        title: o.title?.[0],
        price: Number(o.price?.[0]),
        year: Number(o.year?.[0]),
        mileage: Number(o.mileage?.[0]),
        fuel: o.fuel?.[0],
        transmission: o.transmission?.[0],
        city: o.city?.[0],
        imageUrl: o.imageUrl?.[0],
      }));
      results.push(...offers);
    }
  }

  console.log(`✅ Total offers fetched: ${results.length}`);
  return results;
}
