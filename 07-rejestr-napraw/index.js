// Zadanie 7 - Rejestr napraw w serwisie
// Co działa: find() (wyszukanie), map()+spread (niemutowalna zmiana statusu), licznik "w trakcie".
// Rozszerzenie własne: funkcje pomocnicze findRepair/updateStatus działające na dowolnej tablicy.
// Największa trudność: zmiana statusu bez mutacji - przez `{ ...repair, status }` tworzę
//   nowy obiekt tylko dla pasującego rekordu; łatwo tu przez przypadek ruszyć oryginał.

const repairs = [
  { id: 1, client: "Anna", device: "laptop", status: "nowe" },
  { id: 2, client: "Piotr", device: "telefon", status: "w trakcie" },
  { id: 3, client: "Ola", device: "tablet", status: "zakończone" },
];

function findRepair(list, id) {
  return list.find((repair) => repair.id === id);
}

function updateStatus(list, id, newStatus) {
  return list.map((repair) =>
    repair.id === id ? { ...repair, status: newStatus } : repair
  );
}

console.log("Znalezione zgłoszenie #1:", findRepair(repairs, 1));

const updatedRepairs = updateStatus(repairs, 1, "w trakcie");
const inProgressCount = updatedRepairs.filter((r) => r.status === "w trakcie").length;

console.log("\nOryginał (niezmieniony):");
console.table(repairs);
console.log("Po aktualizacji:");
console.table(updatedRepairs);
console.log(`Zgłoszeń w trakcie: ${inProgressCount}`);
