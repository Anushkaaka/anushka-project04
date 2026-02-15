
    function addTask() {
    const taskInput = document.getElementById("taskInput");
    const category = document.getElementById("category").value;
    const pendingList = document.getElementById("pendingTasks");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${taskInput.value} (${category})
        <button onclick="completeTask(this)">Complete</button>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    pendingList.appendChild(li);
    taskInput.value = "";
}

// ✅ Move task to completed
function completeTask(button){
    const li = button.parentElement;
    document.getElementById("completedTasks").appendChild(li);

    button.remove(); // removes complete button after clicking
}

// ✅ Delete task
function deleteTask(button){
    button.parentElement.remove();
}