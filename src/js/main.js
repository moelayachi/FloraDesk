import { loadPlants } from "./data/plantData.js";
import { updateDashboard } from "./ui/dashboardUI.js";
import { renderPlants } from "./ui/plantUI.js";
import { setPlants } from "./Inventory/State.js";
import { filterPlant } from "./plants/plantFilters.js";
import "./ui/weatherUI.js";

const plants = await loadPlants();
updateDashboard(plants);
setPlants(plants);
renderPlants(plants);
filterPlant();


/* function returnFirstElement (plants){
    for( element of plants){
        
    }
    
} */


    async function loadArray (){
        const response = await fetch ("/data/plants.json")
    }