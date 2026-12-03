export async function loadPlants() {
  const response = await fetch("data/plants.json");
  if (!response.ok) {
    throw new Error("Failed to load plants data");
  }
  const data = await response.json();
  return data.plants;
}
