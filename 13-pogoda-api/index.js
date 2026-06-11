// Zadanie 13 - Pobieranie danych o pogodzie z API
// Co działa: fetch() + async/await + try...catch, odczyt temperatury i wiatru z JSON.
// Rozszerzenie własne: funkcja przyjmuje latitude/longitude jako parametry (z wartościami domyślnymi).
// Największa trudność: dwa `await` - przy fetch i przy .json() - oraz obsłużenie błędu
//   HTTP (sprawdzenie response.ok) wewnątrz try/catch, a nie tylko wyjątku sieciowego.

async function getWeather(latitude = 50.29, longitude = 19.1) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    const { temperature_2m, wind_speed_10m } = data.current;

    console.log(`Pogoda dla (${latitude}, ${longitude}):`);
    console.log(`- Temperatura: ${temperature_2m} ${data.current_units.temperature_2m}`);
    console.log(`- Wiatr: ${wind_speed_10m} ${data.current_units.wind_speed_10m}`);
    return data.current;
  } catch (error) {
    console.error(`Nie udało się pobrać pogody: ${error.message}`);
  }
}

getWeather();
getWeather(52.23, 21.01); // Warszawa
