// Zadanie 3 - Lista zakupów z priorytetami
// Co działa: wypisanie listy, filtrowanie pilnych, mapowanie nazw na wielkie litery.
// Rozszerzenie własne: łączna liczba sztuk do kupienia (reduce).
// Największa trudność: upewnienie się, że map/filter tworzą nowe tablice i nie ruszają
//   oryginału - odruchowo chciałem nadpisać shoppingList wynikiem transformacji.

const shoppingList = [
  { name: "chleb", quantity: 2, urgent: true },
  { name: "mleko", quantity: 1, urgent: false },
  { name: "jajka", quantity: 10, urgent: true },
  { name: "makaron", quantity: 3, urgent: false },
];

console.log("Lista zakupów:");
shoppingList.forEach((item) =>
  console.log(`- ${item.name} x${item.quantity}${item.urgent ? " (pilne)" : ""}`)
);

const urgentItems = shoppingList.filter((item) => item.urgent);
const upperCaseNames = shoppingList.map((item) => item.name.toUpperCase());

console.log(`\nLiczba pozycji pilnych: ${urgentItems.length}`);
console.log("Nazwy (WIELKIE LITERY):", upperCaseNames.join(", "));

const totalUnits = shoppingList.reduce((sum, item) => sum + item.quantity, 0);
console.log(`Łączna liczba sztuk: ${totalUnits}`);
