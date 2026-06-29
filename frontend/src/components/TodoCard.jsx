import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Edit2, CheckCircle, Circle, Eye } from 'lucide-react';
import './TodoCard.css';

const TodoCard = ({ todo, onToggleComplete, onEdit, onDelete }) => {
  const priorityClass = `badge badge-${todo.priority.toLowerCase()}`;

  return (
    <div className={`todo-card ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-card-header">
        <div className="todo-card-title-group">
          <button 
            className="todo-toggle" 
            onClick={() => onToggleComplete(todo)}
            aria-label={todo.completed ? "Mark as pending" : "Mark as completed"}
          >
            {todo.completed ? (
              <CheckCircle className="icon-success" size={20} />
            ) : (
              <Circle className="icon-muted" size={20} />
            )}
          </button>
          <h3 className="todo-title">{todo.title}</h3>
        </div>
        <span className={priorityClass}>{todo.priority}</span>
      </div>
      
      {todo.description && (
        <div className="todo-card-body">
          <p className="todo-description">{todo.description}</p>
        </div>
      )}
      
      <div className="todo-card-footer">
        <div className="todo-date" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span>Created: {new Date(todo.createdAt).toLocaleDateString()}</span>
          {todo.dueDate && (
            <span style={{ color: 'var(--danger-color)' }}>
              Due: {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
        <div className="todo-actions">
          <Link to={`/todo?id=${todo.id}`} className="btn-icon view" title="View Details">
            <Eye size={18} />
          </Link>
          <button 
            onClick={() => onEdit(todo)} 
            className="btn-icon edit" 
            title="Edit"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={() => onDelete(todo.id)} 
            className="btn-icon delete" 
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoCard;
