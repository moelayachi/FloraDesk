import { getPlants, setPlants } from "../Inventory/State.js";
import { editPlant, renderPlants } from "../ui/plantUI.js";
import { updateDashboard } from "../ui/dashboardUI.js";
import { plantsGrid } from "../ui/plantUI.js";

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
const urlError = document.getElementById("image-error");
const ajouter = document.getElementById("ajouter-btn");
const annuler = document.getElementById("annuler-form");
export const formAjouter = document.getElementById("form-container");
const plantForm = document.getElementById("plant-form");

const nameRegex = /^[A-Za-z\s']{2,50}$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;
const quantityRegex = /^\d+$/;
const urlRegex = /^https?:\/\/\S+$/i;
ajouter.addEventListener("click", () => {
  formAjouter.classList.remove("hidden");
  plantForm.reset();
});
annuler.addEventListener("click", () => {
  formAjouter.classList.add("hidden");
});

let editCard = null;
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
  } else {
    quantityError.classList.add("hidden");
  }

  const isValideImage = urlRegex.test(url.value) || url.value === ""
  if (!isValideImage) {
    urlError.classList.remove("hidden");
    
    validation = false;
  } else {
    urlError.classList.add("hidden");
    console.log("out")
  }

  if (!validation) return;
  const currrentInventory = getPlants();
  if (editCard === null) {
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

    currrentInventory.push(newPlant);
  } else {
    const editingPlant = currrentInventory.find(
      (plant) => plant.id === editCard,
    );

    if (!editingPlant) return;

    Object.assign(editingPlant, {
      name: nameInput.value.trim(),
      scientificName: scientificName.value.trim(),
      category: category.value,
      exposition: exposition.value,
      quantity: Number(quantity.value) || 0,
      price: Number(price.value),
      image: url.value,
    });
    editCard = null;
  }
  setPlants(currrentInventory);
  updateDashboard(currrentInventory);
  renderPlants(currrentInventory);
  formAjouter.classList.add("hidden");
});

plantsGrid.addEventListener("click", (e) => {
  const plants = getPlants();
  const editBtn = e.target.closest(".edit");
  if (!editBtn) return;

  document.getElementById("form-container").classList.remove("hidden");

  const plantId = editBtn.id;
  const plant = plants.find((element) => element.id === plantId);
  editCard = plant ? plant.id : null;

  if (!plant) return;

  document.getElementById("plant-name").value = plant.name;
  document.getElementById("plant-scientific").value = plant.scientificName;
  document.getElementById("plant-category").value = plant.category;
  document.getElementById("plant-exposure").value = plant.exposition;
  document.getElementById("plant-quantity").value = plant.quantity;
  document.getElementById("plant-price").value = plant.price;
  document.getElementById("plant-image").value = plant.image;
});
