// Zadanie 14 - Lista zadań "to do" z obsługą statusu
// Co działa: addTodo / markDone / getPending - wszystko niemutowalnie (spread, map, filter).
// Rozszerzenie własne: automatyczne nadawanie kolejnego id (Math.max) przy dodawaniu.
// Największa trudność: utrzymanie niemutowalności przy każdej operacji - nowa tablica
//   przez spread i nowy obiekt przez { ...todo, done: true }, bez ruszania oryginalnych rekordów.

let todos = [
  { id: 1, title: "Oddać projekt", done: false },
  { id: 2, title: "Przeczytać rozdział", done: true },
  { id: 3, title: "Przygotować prezentację", done: false },
];

function addTodo(list, title) {
  const nextId = list.length ? Math.max(...list.map((t) => t.id)) + 1 : 1;
  return [...list, { id: nextId, title, done: false }];
}

function markDone(list, id) {
  return list.map((todo) => (todo.id === id ? { ...todo, done: true } : todo));
}

function getPending(list) {
  return list.filter((todo) => !todo.done);
}

console.log("Start:", todos);

todos = addTodo(todos, "Wysłać maila");
console.log("\nPo dodaniu zadania:", todos);

todos = markDone(todos, 1);
console.log("\nPo oznaczeniu #1 jako done:", todos);

console.log("\nNiewykonane:", getPending(todos));
