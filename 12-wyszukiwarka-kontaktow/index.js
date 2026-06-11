// Zadanie 12 - Wyszukiwarka kontaktów
// Co działa: funkcje byCity i favoritesOnly (filter), formatContacts (map), 2+ wywołania.
// Rozszerzenie własne: wyszukiwanie po fragmencie nazwy (searchByName, case-insensitive).
// Największa trudność: wyszukiwanie po fragmencie nazwy niewrażliwe na wielkość liter -
//   trzeba sprowadzić obie strony do toLowerCase przed użyciem includes.

const contacts = [
  { name: "Anna Nowak", phone: "500-100-200", city: "Katowice", favorite: true },
  { name: "Piotr Lis", phone: "501-300-700", city: "Sosnowiec", favorite: false },
  { name: "Ola Marek", phone: "502-400-900", city: "Katowice", favorite: true },
];

function byCity(list, city) {
  return list.filter((contact) => contact.city === city);
}

function favoritesOnly(list) {
  return list.filter((contact) => contact.favorite);
}

function searchByName(list, fragment) {
  const needle = fragment.toLowerCase();
  return list.filter((contact) => contact.name.toLowerCase().includes(needle));
}

function formatContacts(list) {
  return list.map((contact) => `${contact.name} — ${contact.phone}`);
}

console.log("Kontakty z Katowic:");
console.log(formatContacts(byCity(contacts, "Katowice")).join("\n"));

console.log("\nUlubione:");
console.log(formatContacts(favoritesOnly(contacts)).join("\n"));

console.log("\nWyszukiwanie po 'ola':");
console.log(formatContacts(searchByName(contacts, "ola")).join("\n"));
