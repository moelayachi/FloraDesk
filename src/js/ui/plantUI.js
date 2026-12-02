const plantsGrid = document.getElementById("plants-Container");

export function createPlantCard(plant) {
  const card = document.createElement("article");
  card.className = "bg-white rounded-xl shadow p-4 border border-green-100";
  const plantName = document.createElement("h3");
  plantName.textContent = plant.name;
  const plantSientificName = document.createElement("p")
  plantSientificName.textContent = plant.scientificName
  const plantCategory = document.createElement("p")
  plantCategory.textContent = plant.category

  card.append(plantName, plantSientificName, plantCategory);
}
