const API_URL = "http://localhost:3000/tasks";
let editId = null;

async function fetchTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="${task.completed ? 'completed' : ''}" onclick="toggleComplete(${task.id})">${task.title}</span>
                        <div>
                            <button onclick="editTask(${task.id}, '${task.title.replace(/'/g,"\'")}')">Edit</button>
                            <button onclick="deleteTask(${task.id})">Delete</button>
                        </div>`;
        list.appendChild(li);
    });
}

async function addOrEditTask() {
    const input = document.getElementById('taskInput');
    const title = input.value.trim();
    if(!title) return alert('Enter a task');

    if(editId) {
        // Edit task
        await fetch(`${API_URL}/${editId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });
        editId = null;
        input.nextElementSibling.textContent = 'Add Task';
    } else {
        // Add task
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });
    }
    input.value = '';
    fetchTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchTasks();
}

function editTask(id, title) {
    const input = document.getElementById('taskInput');
    input.value = title;
    editId = id;
    input.nextElementSibling.textContent = 'Update Task';
}

async function toggleComplete(id) {
    await fetch(`${API_URL}/${id}/toggle`, { method: 'PUT' });
    fetchTasks();
}

fetchTasks();