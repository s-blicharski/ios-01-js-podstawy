// Zadanie 10 - Dziennik aktywności sportowej
// Co działa: łączny czas i kalorie (reduce), filtr aktywności > 30 min, raport (template literals).
// Rozszerzenie własne: wskazanie najbardziej kalorycznego treningu (reduce).
// Największa trudność: dwa osobne reduce (czas i kalorie) oraz wskazanie najbardziej
//   kalorycznego treningu przez reduce bez wartości początkowej (pusta tablica rzuci błąd).

const activities = [
  { type: "bieg", minutes: 35, calories: 320 },
  { type: "rower", minutes: 50, calories: 410 },
  { type: "spacer", minutes: 20, calories: 90 },
  { type: "siłownia", minutes: 60, calories: 450 },
];

const totalMinutes = activities.reduce((sum, a) => sum + a.minutes, 0);
const totalCalories = activities.reduce((sum, a) => sum + a.calories, 0);
const longActivities = activities.filter((a) => a.minutes > 30);

const topBurn = activities.reduce((best, a) => (a.calories > best.calories ? a : best));

console.log("=== Raport tygodniowy ===");
console.log(`Łączny czas: ${totalMinutes} min`);
console.log(`Spalone kalorie: ${totalCalories} kcal`);
console.log(`Aktywności > 30 min: ${longActivities.length} (${longActivities.map((a) => a.type).join(", ")})`);
console.log(`Najbardziej kaloryczny trening: ${topBurn.type} (${topBurn.calories} kcal)`);
