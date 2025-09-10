const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA_FILE = './data.json';

// Get all tasks
app.get('/tasks', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data.tasks);
});

// Add a new task
app.post('/tasks', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const newTask = { id: Date.now(), title: req.body.title, completed: false };
    data.tasks.push(newTask);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
    res.json(newTask);
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    data.tasks = data.tasks.filter(task => task.id != req.params.id);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
    res.json({ message: 'Deleted successfully' });
});

// Toggle task completed
app.put('/tasks/:id/toggle', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const task = data.tasks.find(task => task.id == req.params.id);
    if (task) {
        task.completed = !task.completed;
        fs.writeFileSync(DATA_FILE, JSON.stringify(data));
        res.json(task);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

// Edit task
app.put('/tasks/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const task = data.tasks.find(task => task.id == req.params.id);
    if (task) {
        task.title = req.body.title;
        fs.writeFileSync(DATA_FILE, JSON.stringify(data));
        res.json(task);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
