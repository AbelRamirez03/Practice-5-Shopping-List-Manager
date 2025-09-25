
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Add Task
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
        if (taskText !== "") {
        addTask(taskText);
        taskInput.value = "";
    }
});

// Function to add task to list
function addTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <div>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

// Edit task
li.querySelector('.edit-btn').addEventListener('click', () => {
    const newTask = prompt("Edit task:", li.querySelector('span').textContent);
    if (newTask !== null && newTask.trim() !== "") {
        li.querySelector('span').textContent = newTask.trim();
    }
});

// Delete task
li.querySelector('.delete-btn').addEventListener('click', () => {
    li.remove();
});

taskList.appendChild(li);
}
