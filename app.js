const express = require('express');
const app = express();

app.use(express.json()); // Parse JSON request bodies

// Temporary Todo storage
let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build CRUD API', completed: false }
];

// ==========================================
// 1. GET ALL TODOS – READ
// ==========================================

app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// ==========================================
// 2. GET ACTIVE TODOS – READ
// ==========================================

app.get('/todos/active', (req, res) => {
  const active = todos.filter((todo) => !todo.completed);

  res.status(200).json(active);
});

// ==========================================
// 3. GET COMPLETED TODOS – READ
// ==========================================

app.get('/todos/completed', (req, res) => {
  const completed = todos.filter((todo) => todo.completed);

  res.status(200).json(completed);
});

// ==========================================
// 4. GET SINGLE TODO – READ ONE
// ==========================================

app.get('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      message: 'Todo not found'
    });
  }

  res.status(200).json(todo);
});

// ==========================================
// 5. POST NEW TODO – CREATE
// ==========================================

app.post('/todos', (req, res) => {
  if (
    typeof req.body.task !== 'string' ||
    !req.body.task.trim()
  ) {
    return res.status(400).json({
      message: 'Task field is required'
    });
  }

  const newTodo = {
    id: todos.length + 1,
    task: req.body.task.trim(),
    completed: false
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

// ==========================================
// 6. PATCH TODO – UPDATE
// ==========================================

app.patch('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      message: 'Todo not found'
    });
  }

  Object.assign(todo, req.body);

  res.status(200).json(todo);
});

// ==========================================
// 7. DELETE TODO – DELETE
// ==========================================

app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const initialLength = todos.length;

  todos = todos.filter((todo) => todo.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({
      message: 'Todo not found'
    });
  }

  res.status(204).send();
});

// ==========================================
// 8. ERROR HANDLING MIDDLEWARE
// ==========================================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: 'Server error!'
  });
});

// ==========================================
// 9. START SERVER
// ==========================================

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});