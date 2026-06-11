// Zadanie 9 - Prosty koszyk sklepu
// Co działa: wartość pozycji (map), suma (reduce), opisy "ilość × nazwa", rabat po progu.
// Rozszerzenie własne: liczba sztuk łącznie + informacja, ile brakuje do progu rabatu.
// Największa trudność: rabat trzeba liczyć od sumy SPRZED rabatu, a opisy (map) i sumę
//   (reduce) policzyć osobno - kuszące było mieszanie tego w jednej pętli.

const cart = [
  { name: "Chleb", price: 4.5, quantity: 2 },
  { name: "Ser", price: 9.9, quantity: 1 },
  { name: "Sok", price: 6.2, quantity: 3 },
];

const discountThreshold = 30;
const discountPercent = 10;

const lineDescriptions = cart.map(
  (item) => `${item.quantity} × ${item.name} = ${(item.price * item.quantity).toFixed(2)} zł`
);

const totalBeforeDiscount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

const qualifiesForDiscount = totalBeforeDiscount > discountThreshold;
const totalAfterDiscount = qualifiesForDiscount
  ? totalBeforeDiscount * (1 - discountPercent / 100)
  : totalBeforeDiscount;

const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
const toThreshold = Math.max(0, discountThreshold - totalBeforeDiscount);

console.log("=== Koszyk ===");
lineDescriptions.forEach((line) => console.log(`- ${line}`));
console.log(`\nSztuk łącznie: ${totalItems}`);
console.log(`Suma przed rabatem: ${totalBeforeDiscount.toFixed(2)} zł`);
if (qualifiesForDiscount) {
  console.log(`Rabat ${discountPercent}% naliczony.`);
  console.log(`Suma po rabacie: ${totalAfterDiscount.toFixed(2)} zł`);
} else {
  console.log(`Do rabatu brakuje: ${toThreshold.toFixed(2)} zł`);
}
