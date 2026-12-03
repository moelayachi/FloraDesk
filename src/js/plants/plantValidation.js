import { getPlants, setPlants } from "../Inventory/State.js";
import { renderPlants } from "../ui/plantUI.js";

const nameInput = document.getElementById("plant-name");
const nameError = document.getElementById("name-error");
const nomScientific = document.getElementById("plant-scientific")
const category = document.getElementById("plant-category");
const categoryError = document.getElementById("category-error")
const exposition = document.getElementById("plant-exposure")
const expositionError = document.getElementById("exposure-error")
const quantity = document.getElementById("plant-quantity")
const price = document.getElementById("plant-price")
const priceError = document.getElementById("price-error")
const url = document.getElementById("plant-image")
const ajouter = document.getElementById("ajouter-btn")
const annuler = document.getElementById("annuler-form")
const formAjouter = document.getElementById("form-container")

const nameRegex = /^[A-Za-z\s']{2,50}$/
const priceRegex = /^\d+(\.\d{1,2})?$/


ajouter.addEventListener("click", () => {
    formAjouter.classList.remove("hidden")
})
annuler.addEventListener("click",() => {
formAjouter.classList.add("hidden")
})


 formAjouter.addEventListener("submit", (e) => {
e.preventDefault()
let validation = true
if (!nameRegex.test(nameInput.value.trim())){
    nameError.classList.remove("hidden")
    validation = false
}else{
    nameError.classList.add("hidden")
}

if(category.value === ""){
    categoryError.classList.remove("hidden")
    validation = false
}else{
    categoryError.classList.add("hidden")
}
if (exposition.value === ""){
    expositionError.classList.remove("hidden")
    validation = false
}else{
    expositionError.classList.add("hidden")
}
if(!priceRegex.test(price.value.trim())){
    priceError.classList.remove("hidden")
    validation = false 
}else{
     priceError.classList.add("hidden")
}
const plants = getPlants();
const plantId = crypto.randomUUID();

const newPlant = {
    id: plantId,
    name: nameInput.value,
    nomScientific: nomScientific.value,
    category: category.value,
    exposition: exposition.value,
    quantity: quantity.value,
    price: price.value,
    url: url.value,
}

plants.push(newPlant)
setPlants(plants)
renderPlants(plants)

return validation

})

