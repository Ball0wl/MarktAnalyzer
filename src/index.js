import fs from "fs";
import path from "path";
import { fetchEbayData } from "./ebay/ebayClient.js";
import { calculateStats } from "./analysis/priceStats.js";
import { exportToCsv } from "./export/exportCsv.js";

// Pfad zur Produktliste
const productsPath = path.resolve("./config/products.json");
// JSON Datei lesen
const productsData = fs.readFileSync(productsPath, "utf-8");
// JSON in JS Objekt umwandeln
const products = JSON.parse(productsData);

async function main() {
  const results = [];

  for (const product of products) {
    console.log(`🔍 Analysiere: ${product.name}`);

    // Dummy eBay Daten abrufen
    const items = await fetchEbayData(product.query);

    // Preise extrahieren
    const prices = items.map(i => i.price.value);

    // Statistiken berechnen
    const stats = calculateStats(prices);

    console.log(`📊 ${product.name}: Median ${stats.median}€, Ø ${stats.average}€, Min ${stats.min}€, Max ${stats.max}€`);

    // Ergebnisse für CSV speichern
    results.push({
      product: product.name,
      ...stats
    });
  }

  // CSV exportieren
  await exportToCsv("markt-analyzer.csv", results);
}

// Programm starten
main();