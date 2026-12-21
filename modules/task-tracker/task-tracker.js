const API_URL = "http://localhost:3000";
const TEAM_API_URL = "https://fresher-hub-api-cloudus.onrender.com";

// Load shared header
fetch("../../header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header-bar").innerHTML = data;
    });

// Get the assigned-to dropdown
const assignedTo = document.getElementById("assignedTo");

// Fetch team members
async function loadTeamMembers() {
    try {
        const response = await fetch(`${TEAM_API_URL}/team`);

        const team = await response.json();

        team.forEach(member => {
            const option = document.createElement("option");

            option.value = member.name;
            option.textContent = member.name;

            assignedTo.appendChild(option);
        });

    } catch (error) {
        console.error("Error loading team members:", error);
    }
}

// Get the task form
const taskForm = document.getElementById("taskForm");

// Handle form submission
let isSubmitting = false;

taskForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (isSubmitting) {
        return;
    }

    isSubmitting = true;

    const title = document.getElementById("title").value;
    const assignedToValue = document.getElementById("assignedTo").value;
    const dueDate = document.getElementById("dueDate").value;

    const newTask = {
        title: title,
        assignedTo: assignedToValue,
        status: "todo",
        dueDate: dueDate,
        createdAt: new Date().toISOString()
    };

    try {

        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTask)
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        taskForm.reset();

        alert("Task added successfully!");

    } catch (error) {
        console.error("Error adding task:", error);
        alert("Unable to add task");
    } finally {
        isSubmitting = false;
    }

});

// Load team members when page opens
loadTeamMembers();

// Load shared footer
fetch("../../footer.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Footer not found");
        }

        return response.text();
    })
    .then(data => {
        const footerContainer = document.getElementById("footer-container");

        footerContainer.innerHTML = data;

        // Dynamic current year
        const currentYear = footerContainer.querySelector("#currentYear");

        if (currentYear) {
            currentYear.textContent = new Date().getFullYear();
        }
    })
    .catch(error => {
        console.error("Footer Error:", error);
    });