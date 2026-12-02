import { loadPlants } from "./data/plantData.js";
import { updateDashboard } from "./ui/dashboardUI.js";

const plants = await loadPlants();
updateDashboard(plants);
