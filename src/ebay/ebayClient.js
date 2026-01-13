export async function fetchEbayData(query) {
  return [
    { title: `${query} – Artikel 1`, price: { value: 2.5, currency: "EUR" } },
    { title: `${query} – Artikel 2`, price: { value: 3.0, currency: "EUR" } },
    { title: `${query} – Artikel 3`, price: { value: 2.8, currency: "EUR" } }
  ];
}