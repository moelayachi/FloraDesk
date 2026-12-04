import { getPlants } from "../Inventory/State.js";
import { renderPlants } from "../ui/plantUI.js";

const searchIput = document.getElementById("search");

export function search() {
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
