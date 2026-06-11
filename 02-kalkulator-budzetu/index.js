// Zadanie 2 - Kalkulator budżetu tygodniowego
// Co działa: suma (reduce), średnia, maksimum + raport tekstowy.
// Rozszerzenie własne: liczba wydatków powyżej średniej (filter).
// Największa trudność: pamiętanie o wartości początkowej 0 w reduce - bez niej przy
//   pustej tablicy leci błąd, a przy danych mieszanych łatwo o złą kolejność argumentów.

const weeklyExpenses = [18.5, 42, 9.99, 27, 61.3, 15, 33.5];

const total = weeklyExpenses.reduce((acc, value) => acc + value, 0);
const average = total / weeklyExpenses.length;
const maxExpense = Math.max(...weeklyExpenses);

const aboveAverageCount = weeklyExpenses.filter((value) => value > average).length;

console.log("=== Raport budżetu tygodniowego ===");
console.log(`Suma wydatków:        ${total.toFixed(2)} zł`);
console.log(`Średni wydatek:       ${average.toFixed(2)} zł`);
console.log(`Największy wydatek:   ${maxExpense.toFixed(2)} zł`);
console.log(`Wydatków > średniej:  ${aboveAverageCount}`);
