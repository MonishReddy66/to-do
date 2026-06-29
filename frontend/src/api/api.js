import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

export const getTodos = () => api.get('/todos');
export const getTodoById = (id) => api.get(`/todos/${id}`);
export const createTodo = (todo) => api.post('/todos', todo);
export const updateTodo = (id, todo) => api.put(`/todos/${id}`, todo);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default api;
