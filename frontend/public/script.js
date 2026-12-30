const API_URL = "/api";

const nameInput = document.getElementById("nameInput");
const addButton = document.getElementById("addButton");
const namesList = document.getElementById("namesList");
const message = document.getElementById("message");


// Fetch all names from Flask backend
async function getNames() {

    try {

        const response = await fetch(`${API_URL}/names`);

        if (!response.ok) {
            throw new Error("Failed to fetch names");
        }

        const data = await response.json();

        namesList.innerHTML = "";

        if (data.names.length === 0) {

            namesList.innerHTML =
                '<li class="empty">No names added yet</li>';

            return;
        }

        data.names.forEach(function(name) {

            const li = document.createElement("li");

            li.textContent = name;

            namesList.appendChild(li);

        });

    } catch (error) {

        namesList.innerHTML =
            '<li class="empty">Backend not connected</li>';

        message.textContent = "Unable to connect to Flask backend.";

    }
}


// Add a new name
async function addName() {

    const name = nameInput.value.trim();

    if (name === "") {

        message.textContent = "Please enter a name.";

        return;
    }

    try {

        const response = await fetch(`${API_URL}/names`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to add name");
        }

        nameInput.value = "";

        message.textContent = "";

        getNames();

    } catch (error) {

        message.textContent = error.message;

    }

}


// Button click event
addButton.addEventListener("click", addName);


// Load names when page opens
getNames();