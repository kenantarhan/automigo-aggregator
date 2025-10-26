import { importOtomoto } from "./importers/otomoto";
import { importOlx } from "./importers/olx";

async function runAll() {
  console.log("🚀 Starting Automigo Aggregator import...");
  await importOtomoto();
  await importOlx();
  console.log("✅ All imports completed");
  process.exit(0);
}

runAll();
