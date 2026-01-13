import { createObjectCsvWriter } from "csv-writer";

export async function exportToCsv(filename, data) {
  const csvWriter = createObjectCsvWriter({
    path: filename,
    header: [
      { id: "product", title: "Produkt" },
      { id: "median", title: "Median" },
      { id: "average", title: "Durchschnitt" },
      { id: "min", title: "Min" },
      { id: "max", title: "Max" },
      { id: "count", title: "Anzahl" },
    ],
  });

  await csvWriter.writeRecords(data);
  console.log(`✅ CSV exportiert: ${filename}`);
}