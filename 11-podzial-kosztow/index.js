// Zadanie 11 - Podział kosztów wyjazdu
// Co działa: koszt całkowity (reduce), suma per osoba (reduce -> obiekt), największy płatnik.
// Rozszerzenie własne: bilans przy równym podziale (kto dopłaca, kto dostaje zwrot).
// Największa trudność: zbudowanie obiektu sum per osoba w reduce z inicjalizacją
//   `acc[name] || 0` - to był najmniej oczywisty fragment, plus poprawny bilans rozliczenia.

const tripCosts = [
  { label: "nocleg", amount: 420, paidBy: "Anna" },
  { label: "paliwo", amount: 260, paidBy: "Piotr" },
  { label: "jedzenie", amount: 180, paidBy: "Anna" },
  { label: "bilety", amount: 140, paidBy: "Ola" },
];

const totalCost = tripCosts.reduce((sum, cost) => sum + cost.amount, 0);

const paidByPerson = tripCosts.reduce((acc, cost) => {
  acc[cost.paidBy] = (acc[cost.paidBy] || 0) + cost.amount;
  return acc;
}, {});

const people = Object.keys(paidByPerson);
const fairShare = totalCost / people.length;

const topPayer = Object.entries(paidByPerson).reduce(
  (top, [name, amount]) => (amount > top.amount ? { name, amount } : top),
  { name: null, amount: -Infinity }
);

console.log("=== Podział kosztów wyjazdu ===");
console.log(`Koszt całkowity: ${totalCost} zł`);
console.log(`Udział na osobę: ${fairShare.toFixed(2)} zł\n`);

console.log("Wpłaty per osoba:");
people.forEach((name) => console.log(`- ${name}: ${paidByPerson[name]} zł`));

console.log(`\nNajwięcej zapłaciła osoba: ${topPayer.name} (${topPayer.amount} zł)\n`);

console.log("Bilans (dodatni = do zwrotu, ujemny = do dopłaty):");
people.forEach((name) => {
  const balance = paidByPerson[name] - fairShare;
  const note = balance >= 0 ? "dostaje zwrot" : "dopłaca";
  console.log(`- ${name}: ${balance.toFixed(2)} zł (${note})`);
});
