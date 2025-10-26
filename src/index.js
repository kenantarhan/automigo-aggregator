import { fetchOffers } from "./aggregator.js";
import { importOffers } from "./importer.js";

console.log("🚀 Automigo Aggregator started...");
const offers = await fetchOffers();
await importOffers(offers);
console.log("✅ Done!");
