import { getPlants } from "../Inventory/State.js";
import { renderPlants } from "../ui/plantUI.js";

const searchIput = document.getElementById("search");
const categoryFilter = document.getElementById("filter-category");
const tirerPar = document.getElementById("sort");

export function filterPlant() {
  let filterArray = [...getPlants()];

  const nameSearch = searchIput.value.trim().toLowerCase();
if (searchIput !== ""){
    filterArray = filterArray.filter(
      (plant) =>
        plant.name.toLowerCase().includes(nameSearch) ||
        plant.scientificName.toLowerCase().includes(nameSearch),
    );
}

renderPlants(filterArray)
}

searchIput.addEventListener("input", filterPlant)





























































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