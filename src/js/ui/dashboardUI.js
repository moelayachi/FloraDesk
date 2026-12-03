const referencesElement = document.getElementById("kpi-refs");
const quantityElement = document.getElementById("kpi-qty");
const valeurElement = document.getElementById("kpi-value");
const critiqueElement = document.getElementById("kpi-critical")


export function updateDashboard(plants) {
  referencesElement.textContent = plants.length;
  quantityElement.textContent = plants.reduce(
    (accumulator, plant) => accumulator + plant.quantity,
    0,
  );
  valeurElement.textContent = plants.reduce(
    (accumulator, plant) => accumulator + plant.quantity * plant.price,
    0,
  );
  critiqueElement.textContent = plants.filter((plant) => plant.quantity <= 5).length
}
