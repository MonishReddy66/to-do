import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, Calendar, Clock, AlertCircle } from 'lucide-react';
import * as api from '../api/api';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import TodoForm from '../components/TodoForm';
import './TodoDetails.css';

const TodoDetails = () => {
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  
  const queryParams = new URLSearchParams(location.search);
  const todoId = queryParams.get('id');

  useEffect(() => {
    if (!todoId) {
      setError('No Todo ID provided.');
      setLoading(false);
      return;
    }
    fetchTodo();
  }, [todoId]);

  const fetchTodo = async () => {
    try {
      setLoading(true);
      const response = await api.getTodoById(todoId);
      setTodo(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 404) {
        setError('Todo not found. It may have been deleted or the ID is invalid.');
      } else {
        setError('Failed to fetch todo details. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (todoData) => {
    try {
      const response = await api.updateTodo(todoId, todoData);
      setTodo(response.data);
      setIsEditModalOpen(false);
    } catch (err) {
      console.error('Failed to update todo', err);
      alert('Failed to update task');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.deleteTodo(todoId);
        navigate('/');
      } catch (err) {
        console.error('Failed to delete todo', err);
        alert('Failed to delete task');
      }
    }
  };

  if (loading) return <Loader />;

  if (error || !todo) {
    return (
      <div className="details-container">
        <div className="details-header">
          <Link to="/" className="btn btn-outline">
            <ArrowLeft size={18} /> Back to List
          </Link>
        </div>
        <div className="error-card">
          <AlertCircle size={48} className="error-icon" />
          <h2 className="error-title">Oops!</h2>
          <p className="error-message">{error}</p>
          <Link to="/" className="btn btn-primary mt-4">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const priorityClass = `badge badge-${todo.priority.toLowerCase()}`;
  const statusClass = `status-badge ${todo.completed ? 'status-completed' : 'status-pending'}`;

  return (
    <div className="details-container">
      <div className="details-header">
        <Link to="/" className="btn btn-outline">
          <ArrowLeft size={18} /> Back to List
        </Link>
        <div className="details-actions">
          <button onClick={() => setIsEditModalOpen(true)} className="btn btn-outline">
            <Edit2 size={18} /> Edit
          </button>
          <button onClick={handleDelete} className="btn btn-danger">
            <Trash2 size={18} /> Delete
          </button>
        </div>
      </div>

      <div className="details-card">
        <div className="details-card-header">
          <h1 className="details-title" style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? 'var(--text-secondary)' : 'inherit' }}>
            {todo.title}
          </h1>
          <div className="details-badges">
            <span className={statusClass}>
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
            <span className={priorityClass}>{todo.priority} Priority</span>
          </div>
        </div>

        <div className="details-body">
          <h3 className="section-title">Description</h3>
          {todo.description ? (
            <p className="details-description">{todo.description}</p>
          ) : (
            <p className="details-description empty">No description provided.</p>
          )}
        </div>

        <div className="details-footer">
          {todo.dueDate && (
            <div className="meta-item" style={{ color: 'var(--danger-color)', fontWeight: 'bold' }}>
              <Calendar size={16} />
              <span>Due: {new Date(todo.dueDate).toLocaleDateString()}</span>
            </div>
          )}
          <div className="meta-item">
            <Calendar size={16} />
            <span>Created: {new Date(todo.createdAt).toLocaleString()}</span>
          </div>
          <div className="meta-item">
            <Clock size={16} />
            <span>Updated: {new Date(todo.updatedAt).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Task"
      >
        <TodoForm 
          initialData={todo} 
          onSubmit={handleUpdate}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default TodoDetails;
