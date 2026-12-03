import { getPlants, setPlants } from "../Inventory/State.js";
import { renderPlants } from "../ui/plantUI.js";
import { updateDashboard } from "../ui/dashboardUI.js";

const nameInput = document.getElementById("plant-name");
const nameError = document.getElementById("name-error");
const scientificName = document.getElementById("plant-scientific");
const category = document.getElementById("plant-category");
const categoryError = document.getElementById("category-error");
const exposition = document.getElementById("plant-exposure");
const expositionError = document.getElementById("exposure-error");
const quantity = document.getElementById("plant-quantity");
const quantityError = document.getElementById("quantity-error");
const price = document.getElementById("plant-price");
const priceError = document.getElementById("price-error");
const url = document.getElementById("plant-image");
const ajouter = document.getElementById("ajouter-btn");
const annuler = document.getElementById("annuler-form");
const formAjouter = document.getElementById("form-container");

const nameRegex = /^[A-Za-z\s']{2,50}$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;
const quantityRegex = /^\d+$/;
const urlRegex = 

ajouter.addEventListener("click", () => {
  formAjouter.classList.remove("hidden");
});
annuler.addEventListener("click", () => {
  formAjouter.classList.add("hidden");
});

formAjouter.addEventListener("submit", (e) => {
  e.preventDefault();
  let validation = true;
  if (!nameRegex.test(nameInput.value.trim())) {
    nameError.classList.remove("hidden");
    validation = false;
  } else {
    nameError.classList.add("hidden");
  }

  if (category.value === "") {
    categoryError.classList.remove("hidden");
    validation = false;
  } else {
    categoryError.classList.add("hidden");
  }
  if (exposition.value === "") {
    expositionError.classList.remove("hidden");
    validation = false;
  } else {
    expositionError.classList.add("hidden");
  }
  if (!priceRegex.test(price.value.trim()) || price.value <= 0) {
    priceError.classList.remove("hidden");
    validation = false;
  } else {
    priceError.classList.add("hidden");
  }
  if (!quantityRegex.test(quantity.value.trim()) || quantity.value <= 0) {
    quantityError.classList.remove("hidden");
    validation = false;
  }else{
     quantityError.classList.add("hidden");
  }
  if (!validation) return;
  const plantId = crypto.randomUUID();
  const newPlant = {
    id: plantId,
    name: nameInput.value.trim(),
    scientificName: scientificName.value.trim(),
    category: category.value,
    exposition: exposition.value,
    quantity: Number(quantity.value) || 0,
    price: Number(price.value),
    image: url.value,
  };
  const updatedPlants = [...getPlants(), newPlant];
  setPlants(updatedPlants);
  updateDashboard(updatedPlants);
  renderPlants(updatedPlants);
  formAjouter.classList.add("hidden");
});
