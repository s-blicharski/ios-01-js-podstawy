// Zadanie 15 - Prosty planer zajęć
// Co działa: classesForDay (filter), opisy zajęć (map), tryb online/stacjonarne, licznik zajęć.
// Rozszerzenie własne: filtr po trybie (classesByMode) - tylko online lub tylko stacjonarne.
// Największa trudność: rozdzielenie dwóch filtrów (po dniu i po trybie) oraz czytelny
//   opis zajęć z warunkowym oznaczeniem online/stacjonarne na podstawie pola boolean.

const schedule = [
  { day: "poniedziałek", subject: "Programowanie", room: "A12", online: false },
  { day: "wtorek", subject: "Bazy danych", room: "online", online: true },
  { day: "czwartek", subject: "Grafika", room: "B03", online: false },
  { day: "piątek", subject: "UX", room: "online", online: true },
];

function classesForDay(list, day) {
  return list.filter((entry) => entry.day === day);
}

function classesByMode(list, isOnline) {
  return list.filter((entry) => entry.online === isOnline);
}

function describe(list) {
  return list.map((entry) => {
    const mode = entry.online ? "online" : "stacjonarne";
    return `${entry.subject} — ${entry.room} — ${mode}`;
  });
}

console.log(`Liczba zajęć w tygodniu: ${schedule.length}\n`);

const day = "wtorek";
console.log(`Zajęcia w dniu: ${day}`);
console.log(describe(classesForDay(schedule, day)).join("\n"));

console.log("\nTylko online:");
console.log(describe(classesByMode(schedule, true)).join("\n"));
