const referencesElement = document.getElementById("kpi-refs");

export function updateDashboard(plants) {
  referencesElement.textContent = plants.length;
}
