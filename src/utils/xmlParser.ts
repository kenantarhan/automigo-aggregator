import { parseStringPromise } from "xml2js";

export async function parseXML(xmlData: string) {
  const parsed = await parseStringPromise(xmlData, { explicitArray: false });
  return parsed;
}
