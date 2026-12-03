import { loadPlants } from "./data/plantData.js";
import { updateDashboard } from "./ui/dashboardUI.js";
import { renderPlants } from "./ui/plantUI.js";
import { getPlants, setPlants } from "./Inventory/State.js";

let plants = await loadPlants();
updateDashboard(plants);
setPlants(plants)
renderPlants(plants);


