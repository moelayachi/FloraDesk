import { loadPlants } from "./data/plantData.js";
import { updateDashboard } from "./ui/dashboardUI.js";
import { renderPlants} from "./ui/plantUI.js";

let plants = await loadPlants();
updateDashboard(plants);
renderPlants(plants);

