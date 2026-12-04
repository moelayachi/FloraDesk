export async function cityApi(cityName) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&countryCode=MA`,
  );

  if (!response.ok) {
    throw new Error("Http Error :", response.status);
  }
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Cette ville n'existe pas");
  }

  return data.results[0];
}

export async function getWeather(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`,
  );
  if (!response.ok) {
    throw new Error("Http Error :", response.status);
  }
  const data = await response.json();
  return data.current;
}

export async function weatherByCity(cityName) {
  const coordonates = await cityApi(cityName);
  const latitude = coordonates.latitude;
  const longitude = coordonates.longitude;

  const weather = await getWeather(latitude, longitude);

  return weather;
}
