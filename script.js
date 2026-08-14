let wastes = JSON.parse(localStorage.getItem("foodWastes")) || [];

const form = document.getElementById("wasteForm");


// Open Modal

function openModal() {
    document.getElementById("modal").style.display = "flex";
}


// Close Modal

function closeModal() {
    document.getElementById("modal").style.display = "none";
}


// Add Waste

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const foodName = document.getElementById("foodName").value.trim();

    const quantity = Number(
        document.getElementById("quantity").value
    );

    const reason = document.getElementById("reason").value;


    if (foodName === "" || quantity <= 0) {
        alert("Please enter valid details.");
        return;
    }


    const waste = {
        id: Date.now(),
        foodName: foodName,
        quantity: quantity,
        reason: reason,
        date: new Date().toLocaleDateString()
    };


    wastes.push(waste);

    saveData();

    form.reset();

    closeModal();

    displayWastes();

});


// Save Data

function saveData() {

    localStorage.setItem(
        "foodWastes",
        JSON.stringify(wastes)
    );

}


// Display Waste

function displayWastes() {

    const wasteList = document.getElementById("wasteList");

    if (wastes.length === 0) {

        wasteList.innerHTML = `
            <div class="empty-state">
                <div>🌿</div>
                <h3>No food waste recorded</h3>
                <p>Start tracking your food waste today.</p>
            </div>
        `;

        updateDashboard();

        return;
    }


    wasteList.innerHTML = "";


    [...wastes].reverse().forEach(function (waste) {

        const item = document.createElement("div");

        item.className = "waste-item";


        item.innerHTML = `
            <div class="waste-info">

                <div class="food-icon">
                    🍽️
                </div>

                <div>
                    <h3>${escapeHTML(waste.foodName)}</h3>

                    <p>
                        ${escapeHTML(waste.reason)}
                        • ${waste.date}
                    </p>
                </div>

            </div>

            <div>
                <span class="waste-quantity">
                    ${waste.quantity} g
                </span>

                <button
                    class="delete-btn"
                    onclick="deleteWaste(${waste.id})">
                    Delete
                </button>
            </div>
        `;


        wasteList.appendChild(item);

    });


    updateDashboard();

}


// Delete Waste

function deleteWaste(id) {

    wastes = wastes.filter(function (waste) {
        return waste.id !== id;
    });

    saveData();

    displayWastes();

}


// Clear All

function clearAll() {

    if (wastes.length === 0) {
        return;
    }


    const confirmDelete = confirm(
        "Are you sure you want to delete all records?"
    );


    if (confirmDelete) {

        wastes = [];

        saveData();

        displayWastes();

    }

}


// Update Dashboard

function updateDashboard() {

    const total = wastes.reduce(
        function (sum, waste) {
            return sum + waste.quantity;
        },
        0
    );


    document.getElementById("totalWaste").textContent =
        `${total.toFixed(0)} g`;


    document.getElementById("totalEntries").textContent =
        wastes.length;


    const today = new Date().toLocaleDateString();


    const todayEntries = wastes.filter(
        function (waste) {
            return waste.date === today;
        }
    );


    document.getElementById("todayCount").textContent =
        todayEntries.length;


    // Simple goal calculation
    const goal = Math.max(
        0,
        Math.min(100, 100 - (total / 5000) * 100)
    );


    document.getElementById("goalText").textContent =
        `${goal.toFixed(0)}%`;

}


// Prevent HTML injection

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// Close modal when clicking outside

window.addEventListener("click", function (event) {

    const modal = document.getElementById("modal");

    if (event.target === modal) {
        closeModal();
    }

});


// Initial Load

displayWastes();
