import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function importOffers(offers) {
  console.log(`🚀 Importing ${offers.length} offers...`);
  const chunks = [];
  for (let i = 0; i < offers.length; i += 100) {
    chunks.push(offers.slice(i, i + 100));
  }

  for (const chunk of chunks) {
    const { error } = await supabase.from("Vehicle").upsert(
      chunk.map((o) => ({
        externalId: o.id,
        source: o.source ?? "unknown",
        title: o.title,
        price: o.price,
        currency: "PLN",
        mileage: o.mileage ?? null,
        year: o.year ?? null,
        fuel: o.fuel ?? null,
        transmission: o.transmission ?? null,
        location: o.city ?? null,
        imageUrl: o.imageUrl ?? null,
        active: true,
      })),
      { onConflict: "externalId" }
    );

    if (error) console.error("❌ Insert error:", error.message);
    else console.log(`✅ Inserted ${chunk.length} rows`);
  }

  console.log("🏁 Import complete!");
}
