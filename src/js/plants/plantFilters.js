import { getPlants } from "../Inventory/State.js";
import { renderPlants } from "../ui/plantUI.js";

const emptyPlant = document.getElementById("empty-state");
const searchIput = document.getElementById("search");
const categoryFilter = document.getElementById("filter-category");
const tirerPar = document.getElementById("sort");

export function filterPlant() {
  let filterArray = [...getPlants()];

  const nameSearch = searchIput.value.trim().toLowerCase();
  if (searchIput !== "") {
    filterArray = filterArray.filter(
      (plant) =>
        plant.name.toLowerCase().includes(nameSearch) ||
        plant.scientificName.toLowerCase().includes(nameSearch),
    );
  }

  const category = categoryFilter.value;
  if (category !== "") {
    filterArray = filterArray.filter((plant) => category === plant.category);
  }

  const sort = tirerPar.value;
  switch (sort) {
    case "name-a-z":
      filterArray.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-z-a":
      filterArray.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "price-croissant":
      filterArray.sort((a, b) => a.price - b.price);
      break;
    case "price-décroissant":
      filterArray.sort((a, b) => b.price - a.price);
      break;
    case "qty-croissant":
      filterArray.sort((a, b) => a.quantity - b.quantity);
      break;
    case "qty-décroissant":
      filterArray.sort((a, b) => b.quantity - a.quantity);
      break;
    default:
      break;
  }

  if (filterArray.length === 0) {
    emptyPlant.classList.remove("hidden");
  } else {
    emptyPlant.classList.add("hidden");
  }
  renderPlants(filterArray);
}

searchIput.addEventListener("input", filterPlant);
categoryFilter.addEventListener("change", filterPlant);
tirerPar.addEventListener("change", filterPlant);

/* export function search() {
  searchIput.addEventListener("input", () => {
    const plants = getPlants();
    const searchFilter = searchIput.value.trim().toLowerCase();

    const searchFind = plants.filter((plant) => {
      const findNames = (plant.name || "").toLowerCase();
      const findScientificNames = (plant.scientificName || "").toLowerCase();

      return (
        findNames.includes(searchFilter) ||
        findScientificNames.includes(searchFilter)
      );
    });
    renderPlants(searchFind);
  });
}
 */
