// Zadanie 4 - Decyzja: co zabrać na uczelnię
// Co działa: if...else (gotowość), operator ?: (status), && (ostrzeżenie), komunikat zależny od dnia.
// Rozszerzenie własne: lista braków zbierana dynamicznie + ich licznik.
// Największa trudność: zrozumienie, że `&&` zwraca/wykonuje prawą stronę tylko gdy lewa
//   jest prawdziwa - wykorzystanie tego do warunkowego console.log zamiast pełnego if-a.

const hasLaptop = true;
const hasCharger = false;
const hasNotebook = true;
const dayType = "laboratorium";

const isReady = hasLaptop && hasNotebook;

if (isReady) {
  console.log("Masz podstawowy sprzęt na zajęcia.");
} else {
  console.log("Brakuje Ci czegoś podstawowego.");
}

const statusMessage = isReady ? "Status: gotowy" : "Status: niegotowy";
console.log(statusMessage);

!hasCharger && console.log("Uwaga: nie masz ładowarki!");

const dayMessage =
  dayType === "laboratorium"
    ? "Dziś laboratorium — laptop obowiązkowy."
    : "Dziś wykład — wystarczy notatnik.";
console.log(dayMessage);

const missing = [
  !hasLaptop && "laptop",
  !hasCharger && "ładowarka",
  !hasNotebook && "notatnik",
].filter(Boolean);
console.log(`Liczba braków: ${missing.length}${missing.length ? ` (${missing.join(", ")})` : ""}`);
