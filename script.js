const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Add task
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    addTask(taskText);
    saveTasks();
    taskInput.value = "";
});

// Add task to UI
function addTask(text) {
    const li = document.createElement("li");
    li.textContent = text;

    // Mark as completed
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
}

// Save to localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach((li) => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load saved tasks
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task) => {
        addTask(task.text);
        if (task.completed) {
            taskList.lastChild.classList.add("completed");
        }
    });
}

loadTasks();
