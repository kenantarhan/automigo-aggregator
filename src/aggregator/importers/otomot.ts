import axios from "axios";
import { parseXML } from "@/utils/xmlParser";
import prisma from "@/lib/prisma";

export async function importOtomoto() {
  const feedUrl = "https://example.com/otomoto-feed.xml"; // TODO: echte feed

  try {
    const { data } = await axios.get(feedUrl);
    const parsed = await parseXML(data);

    const offers = parsed?.offers?.offer || [];

    for (const item of offers) {
      await prisma.vehicle.upsert({
        where: { externalId: item.id },
        update: {
          title: item.title,
          price: parseFloat(item.price),
          currency: "PLN",
          mileage: parseInt(item.mileage || "0"),
          year: parseInt(item.year || "0"),
          fuel: item.fuel,
          transmission: item.transmission,
          location: item.city,
          source: "otomoto"
        },
        create: {
          externalId: item.id,
          title: item.title,
          price: parseFloat(item.price),
          currency: "PLN",
          mileage: parseInt(item.mileage || "0"),
          year: parseInt(item.year || "0"),
          fuel: item.fuel,
          transmission: item.transmission,
          location: item.city,
          source: "otomoto"
        }
      });
    }

    await prisma.importLog.create({
      data: { source: "otomoto", success: true, message: `Imported ${offers.length} offers` }
    });

    console.log(`✅ Otomoto import complete: ${offers.length} vehicles`);
  } catch (err: any) {
    console.error("❌ Otomoto import failed:", err.message);
    await prisma.importLog.create({
      data: { source: "otomoto", success: false, message: err.message }
    });
  }
}
