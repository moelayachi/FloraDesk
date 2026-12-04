import { updateDashboard } from "./dashboardUI.js";
import { setPlants, getPlants } from "../Inventory/State.js";

export const plantsGrid = document.getElementById("plants-Container");

export function createPlantCard(plant, plants) {
  const card = document.createElement("article");
  card.className = "bg-white rounded-xl shadow p-4 border border-green-100";
  const plantImage = document.createElement("img");
  plantImage.className = "w-full h-40 object-cover rounded-lg mb-3";
  plantImage.src = plant.image;
  plantImage.alt = plant.name;
  const plantName = document.createElement("h3");
  plantName.textContent = plant.name;
  const plantSientificName = document.createElement("p");
  plantSientificName.textContent = plant.scientificName;
  const plantCategory = document.createElement("p");
  plantCategory.textContent = plant.category;
  const plantQuantity = document.createElement("p");
  plantQuantity.textContent = plant.quantity;
  const plantPrice = document.createElement("p");
  plantPrice.textContent = `${plant.price} DH`;
  const plantExposition = document.createElement("p");
  plantExposition.textContent = plant.exposition;
  const stockCritique = document.createElement("span");
  if (plant.quantity <= 5) {
    stockCritique.textContent = "Stock Critique";
    stockCritique.className =
      "bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full";
  }

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.type = "button";
  removeBtn.className = "bg-red-700 text-white px-3 py-2 rounded-lg mr-2";

  removeBtn.addEventListener("click", () => {
    removePlant(plants, plant.id);
    renderPlants(plants);
  });

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.type = "button";
  editBtn.className = "edit bg-green-700 text-white px-3 py-2 rounded-lg";
  editBtn.id = `${plant.id}`
  
  card.append(
    plantImage,
    plantName,
    plantSientificName,
    plantCategory,
    plantQuantity,
    plantPrice,
    plantExposition,
    stockCritique,
    removeBtn,
    editBtn,
  );
  return card;
}


export function renderPlants(plants) {
  plantsGrid.replaceChildren();
  plants.forEach((plant) => {
    const card = createPlantCard(plant, plants);
    plantsGrid.appendChild(card);
});
updateDashboard(plants)
}

export function removePlant(plants, plantId) {
  const remove = plants.findIndex((plant) => plant.id === plantId);
  if (window.confirm("are you sure!")) {
    if (remove !== -1) {
        plants.splice(remove, 1);
        const updatedPlants = [...getPlants()];
        setPlants(updatedPlants);
        updateDashboard(updatedPlants);
        renderPlants(updatedPlants);
    }
  }
  
  
  return;
  
}
export function editPlant (plants, plantId){
  if (edit !== -1){
const plant = plants[edit]
}
}
