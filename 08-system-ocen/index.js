// Zadanie 8 - System ocen studentów
// Co działa: średnia (reduce), próg w stałej, status (?:), funkcja zwracająca obiekt wyniku.
// Rozszerzenie własne: klasyfikacja słowna (bardzo dobry / dobry / dostateczny / niedostateczny).
// Największa trudność: drabinka operatorów `?:` przy klasyfikacji - pilnowanie kolejności
//   progów od najwyższego, żeby ocena nie wpadła do złego przedziału.

const grades = [3.0, 4.0, 5.0, 3.5, 4.5];
const PASS_THRESHOLD = 3.0;

function summarizeGrades(values, threshold = PASS_THRESHOLD) {
  const average = values.reduce((sum, grade) => sum + grade, 0) / values.length;
  const status = average >= threshold ? "zaliczone" : "niezaliczone";
  const classification =
    average >= 4.5 ? "bardzo dobry"
    : average >= 4.0 ? "dobry"
    : average >= 3.0 ? "dostateczny"
    : "niedostateczny";

  return { average: Number(average.toFixed(2)), status, classification };
}

console.log(summarizeGrades(grades));
