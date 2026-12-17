// Get elements from the HTML page
const plantList = document.getElementById("plant-list");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const totalCount = document.getElementById("total-count");
const dueCount = document.getElementById("due-count");
const plantDetails = document.getElementById("plant-details");

// This array will store the plants loaded from the JSON file
let plants = [];

// Convert a date string into a Date object
function getDate(dateString) {
    const parts = dateString.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

// Calculate the next watering date
function getNextWateringDate(plant) {
    const date = getDate(plant.lastWatered);
    date.setDate(date.getDate() + plant.wateringGap);
    return date;
}

// Display a date in a readable format
function formatDate(date) {
    return date.toLocaleDateString("en-IN");
}

// Find out whether a plant needs watering
function getStatus(plant) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextDate = getNextWateringDate(plant);
    nextDate.setHours(0, 0, 0, 0);

    const difference = Math.round((nextDate - today) / (1000 * 60 * 60 * 24));

    if (difference < 0) {
        return { text: "Watering overdue", className: "overdue", due: true };
    }

    if (difference === 0) {
        return { text: "Water today", className: "today", due: true };
    }

    return { text: "Water in " + difference + " days", className: "", due: false };
}

// Show all plants on the page
function displayPlants() {
    const searchText = searchInput.value.toLowerCase();

    let filteredPlants = plants.filter(function(plant) {
        return plant.name.toLowerCase().includes(searchText) ||
               plant.type.toLowerCase().includes(searchText);
    });

    if (sortSelect.value === "name") {
        filteredPlants.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    } else {
        filteredPlants.sort(function(a, b) {
            return getNextWateringDate(a) - getNextWateringDate(b);
        });
    }

    plantList.innerHTML = "";

    if (filteredPlants.length === 0) {
        plantList.innerHTML = "<p>No plants found.</p>";
    }

    filteredPlants.forEach(function(plant) {
        const status = getStatus(plant);
        const card = document.createElement("div");

        card.className = "plant-card";
        card.innerHTML = `
            <h3>${plant.name}</h3>
            <p>Type: ${plant.type}</p>
            <p>Sunlight: ${plant.sunlight}</p>
            <p>Next watering: ${formatDate(getNextWateringDate(plant))}</p>
            <p class="status ${status.className}">${status.text}</p>
        `;

        card.addEventListener("click", function() {
            showDetails(plant);
            document.querySelectorAll(".plant-card").forEach(function(item) {
                item.classList.remove("selected");
            });
            card.classList.add("selected");
        });

        plantList.appendChild(card);
    });

    totalCount.textContent = plants.length;

    let plantsDue = plants.filter(function(plant) {
        return getStatus(plant).due;
    });

    dueCount.textContent = plantsDue.length;
}

// Show information about one selected plant
function showDetails(plant) {
    plantDetails.innerHTML = `
        <p><strong>Name:</strong> ${plant.name}</p>
        <p><strong>Type:</strong> ${plant.type}</p>
        <p><strong>Sunlight:</strong> ${plant.sunlight}</p>
        <p><strong>Water every:</strong> ${plant.wateringGap} days</p>
        <p><strong>Last watered:</strong> ${formatDate(getDate(plant.lastWatered))}</p>
        <p><strong>Next watering:</strong> ${formatDate(getNextWateringDate(plant))}</p>
    `;
}

// Get plant data from the JSON file using Fetch API
async function loadPlants() {
    try {
        const response = await fetch("plants.json");

        if (!response.ok) {
            throw new Error("Could not load plants.json");
        }

        plants = await response.json();
        displayPlants();
    } catch (error) {
        plantList.innerHTML = "<p>Could not load plant data. Open this project using Live Server.</p>";
        console.log(error);
    }
}

// Search when the user types
searchInput.addEventListener("input", displayPlants);

// Sort when the user changes the option
sortSelect.addEventListener("change", displayPlants);

// Start the program
loadPlants();