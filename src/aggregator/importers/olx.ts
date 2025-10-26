import axios from "axios";
import prisma from "@/lib/prisma";

export async function importOlx() {
  const feedUrl = "https://example.com/olx-feed.json"; // TODO: echte feed

  try {
    const { data } = await axios.get(feedUrl);

    for (const item of data.offers) {
      await prisma.vehicle.upsert({
        where: { externalId: item.id },
        update: {
          title: item.title,
          price: item.price,
          currency: "PLN",
          location: item.city,
          source: "olx"
        },
        create: {
          externalId: item.id,
          title: item.title,
          price: item.price,
          currency: "PLN",
          location: item.city,
          source: "olx"
        }
      });
    }

    await prisma.importLog.create({
      data: { source: "olx", success: true }
    });

    console.log(`✅ OLX import complete: ${data.offers.length} vehicles`);
  } catch (err: any) {
    console.error("❌ OLX import failed:", err.message);
    await prisma.importLog.create({
      data: { source: "olx", success: false, message: err.message }
    });
  }
}
