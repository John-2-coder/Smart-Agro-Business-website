// Farmers Dashboard
function addActivity() {
    const activity = document.getElementById('activityInput');
    if (activity && activity.value.trim() !== "") {
        const li = document.createElement('li');
        li.textContent = activity.value;
        document.getElementById('activityList').appendChild(li);
        activity.value = "";
    }
}

function addProduction() {
    const crop = document.getElementById('cropInput');
    const yieldKg = document.getElementById('yieldInput');
    if (crop && yieldKg && crop.value.trim() !== "" && yieldKg.value.trim() !== "") {
        const li = document.createElement('li');
        li.textContent = ${crop.value} - ${yieldKg.value} kg;
        document.getElementById('productionList').appendChild(li);
        crop.value = "";
        yieldKg.value = "";
    }
}

function addProduct() {
    const product = document.getElementById('productInput');
    const price = document.getElementById('priceInput');
    if (product && price && product.value.trim() !== "" && price.value.trim() !== "") {
        const li = document