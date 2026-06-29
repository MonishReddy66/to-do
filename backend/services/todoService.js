const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataFilePath = path.join(__dirname, '../data/todos.json');

const getTodosData = async () => {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};

const saveTodosData = async (todos) => {
  await fs.writeFile(dataFilePath, JSON.stringify(todos, null, 2), 'utf8');
};

const getAllTodos = async () => {
  return await getTodosData();
};

const getTodoById = async (id) => {
  const todos = await getTodosData();
  return todos.find((todo) => todo.id === id);
};

const createTodo = async (todoData) => {
  const todos = await getTodosData();
  const newTodo = {
    id: uuidv4(),
    title: todoData.title.trim(),
    description: todoData.description ? todoData.description.trim() : '',
    dueDate: todoData.dueDate || '',
    completed: false,
    priority: todoData.priority || 'Low',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  todos.push(newTodo);
  await saveTodosData(todos);
  return newTodo;
};

const updateTodo = async (id, updateData) => {
  const todos = await getTodosData();
  const index = todos.findIndex((todo) => todo.id === id);
  
  if (index === -1) {
    return null;
  }

  const existingTodo = todos[index];
  const updatedTodo = {
    ...existingTodo,
    ...updateData,
    id: existingTodo.id, // Ensure ID cannot be changed
    createdAt: existingTodo.createdAt, // Ensure createdAt cannot be changed
    updatedAt: new Date().toISOString(),
  };

  todos[index] = updatedTodo;
  await saveTodosData(todos);
  return updatedTodo;
};

const deleteTodo = async (id) => {
  const todos = await getTodosData();
  const index = todos.findIndex((todo) => todo.id === id);
  
  if (index === -1) {
    return false;
  }

  todos.splice(index, 1);
  await saveTodosData(todos);
  return true;
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
