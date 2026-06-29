import React, { useState, useEffect, useMemo } from 'react';
import { Plus } from 'lucide-react';
import * as api from '../api/api';
import TodoCard from '../components/TodoCard';
import TodoForm from '../components/TodoForm';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import './TodosList.css';

const TodosList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filtering & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('Newest');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await api.getTodos();
      setTodos(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch todos. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    try {
      const response = await api.createTodo(todoData);
      setTodos([...todos, response.data]);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to create todo', err);
      alert('Failed to create task');
    }
  };

  const handleUpdateTodo = async (todoData) => {
    try {
      const response = await api.updateTodo(editingTodo.id, todoData);
      setTodos(todos.map(t => t.id === editingTodo.id ? response.data : t));
      setIsModalOpen(false);
      setEditingTodo(null);
    } catch (err) {
      console.error('Failed to update todo', err);
      alert('Failed to update task');
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      const response = await api.updateTodo(todo.id, { completed: !todo.completed });
      setTodos(todos.map(t => t.id === todo.id ? response.data : t));
    } catch (err) {
      console.error('Failed to toggle completion', err);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.deleteTodo(id);
        setTodos(todos.filter(t => t.id !== id));
      } catch (err) {
        console.error('Failed to delete todo', err);
        alert('Failed to delete task');
      }
    }
  };

  const openAddModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const openEditModal = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const completedCount = todos.filter(t => t.completed).length;

  const processedTodos = useMemo(() => {
    let result = [...todos];

    // Search
    if (searchQuery) {
      result = result.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter
    if (filter === 'Completed') {
      result = result.filter(t => t.completed);
    } else if (filter === 'Pending') {
      result = result.filter(t => !t.completed);
    }

    // Sort
    result.sort((a, b) => {
      if (sort === 'Newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sort === 'Oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (sort === 'Priority') {
        const priorityScore = { High: 3, Medium: 2, Low: 1 };
        return priorityScore[b.priority] - priorityScore[a.priority];
      }
      return 0;
    });

    return result;
  }, [todos, searchQuery, filter, sort]);

  if (loading) return <Loader />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="todos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">You have completed {completedCount} out of {todos.length} tasks.</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={18} /> Add Task
        </button>
      </div>

      <div className="toolbar">
        <div className="toolbar-search">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
        <FilterBar 
          filter={filter} onFilterChange={setFilter}
          sort={sort} onSortChange={setSort}
        />
      </div>

      <div className="todos-container">
        {processedTodos.length > 0 ? (
          <div className="todos-grid">
            {processedTodos.map(todo => (
              <TodoCard 
                key={todo.id} 
                todo={todo}
                onToggleComplete={handleToggleComplete}
                onEdit={openEditModal}
                onDelete={handleDeleteTodo}
              />
            ))}
          </div>
        ) : (
          <EmptyState message={searchQuery ? "No matching tasks found" : "No tasks yet"} />
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingTodo ? 'Edit Task' : 'Add New Task'}
      >
        <TodoForm 
          initialData={editingTodo} 
          onSubmit={editingTodo ? handleUpdateTodo : handleAddTodo}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default TodosList;
