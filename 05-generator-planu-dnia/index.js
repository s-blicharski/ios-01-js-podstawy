// Zadanie 5 - Generator planu dnia
// Co działa: funkcja createDayPlan z parametrem domyślnym, zwrot tekstu przez return, 2 wywołania.
// Rozszerzenie własne: numerowanie zadań i licznik zadań w nagłówku planu.
// Największa trudność: parametr domyślny działa tylko gdy argument jest `undefined` -
//   przekazanie pustej tablicy go nie uruchomi, co na początku mnie zmyliło.

function createDayPlan(name, tasks = ["odpoczynek"]) {
  const numbered = tasks.map((task, index) => `  ${index + 1}. ${task}`).join("\n");
  return `Plan dnia dla: ${name}\nLiczba zadań: ${tasks.length}\n${numbered}`;
}

const myTasks = ["zajęcia", "zakupy", "trening"];

console.log(createDayPlan("Szymon", myTasks));
console.log("---");
console.log(createDayPlan("Anna"));
