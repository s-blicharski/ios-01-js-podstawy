// Zadanie 1 - Wizytówka użytkownika
// Co działa: budowa obiektu profilu i generowanie komunikatów tekstowych.
// Rozszerzenie własne: dodatkowe pole `favoriteLanguage` + funkcja pomocnicza describeProfile().
// Największa trudność: pilnowanie, żeby policzyć fullName raz i używać go w kilku
//   komunikatach, zamiast sklejać imię i nazwisko przy każdym console.log.

const profile = {
  firstName: "Szymon",
  lastName: "Kowalczyk",
  city: "Katowice",
  age: 21,
  fieldOfStudy: "informatyka",
  favoriteLanguage: "JavaScript",
};

const fullName = `${profile.firstName} ${profile.lastName}`;

function describeProfile(p) {
  return `${fullName} mieszka w ${p.city} i studiuje ${p.fieldOfStudy}.`;
}

console.log(`Użytkownik: ${fullName}`);
console.log(describeProfile(profile));

const adultInfo = profile.age >= 18 ? "jest pełnoletni/a" : "jest niepełnoletni/a";
console.log(`${profile.firstName} ${adultInfo} (wiek: ${profile.age}).`);

console.log(`Ulubiony język programowania: ${profile.favoriteLanguage}.`);
