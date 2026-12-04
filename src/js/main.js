import { loadPlants } from "./data/plantData.js";
import { updateDashboard } from "./ui/dashboardUI.js";
import { renderPlants } from "./ui/plantUI.js";
import { setPlants } from "./Inventory/State.js";
import { filterPlant } from "./plants/plantFilters.js";
import "./plants/plantFilters.js"


const plants = await loadPlants();
updateDashboard(plants);
setPlants(plants);
renderPlants(plants);
filterPlant()

