const todoService = require('../services/todoService');
const { validateTodo } = require('../utils/validators');

const getTodos = async (req, res) => {
  try {
    const todos = await todoService.getAllTodos();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

const getTodoById = async (req, res) => {
  try {
    const todo = await todoService.getTodoById(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todo' });
  }
};

const createTodo = async (req, res) => {
  try {
    const validationErrors = validateTodo(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({ errors: validationErrors });
    }

    const newTodo = await todoService.createTodo(req.body);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

const updateTodo = async (req, res) => {
  try {
    // If updating title or priority, validate them
    if (req.body.title !== undefined || req.body.priority !== undefined) {
      // Create a dummy object combining existing data or defaults for validation
      // But since validateTodo expects the full object for creation, we'll selectively validate
      const validationErrors = [];
      if (req.body.title !== undefined && (typeof req.body.title !== 'string' || req.body.title.trim() === '')) {
        validationErrors.push('Title cannot be empty');
      }
      if (req.body.priority !== undefined && !['Low', 'Medium', 'High'].includes(req.body.priority)) {
        validationErrors.push('Priority must be Low, Medium, or High');
      }

      if (validationErrors.length > 0) {
        return res.status(400).json({ errors: validationErrors });
      }
    }

    const updatedTodo = await todoService.updateTodo(req.params.id, req.body);
    if (!updatedTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const success = await todoService.deleteTodo(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
