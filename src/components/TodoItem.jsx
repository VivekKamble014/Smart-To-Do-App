import React, { useState, useEffect } from 'react';
import { 
  FaCheck, 
  FaEdit, 
  FaTrash, 
  FaClock, 
  FaExclamationTriangle,
  FaTag,
  FaFlag
} from 'react-icons/fa';

const TodoItem = ({ todo, onToggleComplete, onDeleteTodo, onStartEditing, isEditing }) => {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    if (!todo.dueDate) {
      setTimeLeft(null);
      setIsOverdue(false);
      return;
    }

    const updateCountdown = () => {
      const now = new Date();
      const dueDate = new Date(todo.dueDate);
      const diff = dueDate - now;

      if (diff <= 0) {
        setTimeLeft('Overdue');
        setIsOverdue(true);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (days > 0) {
          setTimeLeft(`${days}d ${hours}h`);
        } else if (hours > 0) {
          setTimeLeft(`${hours}h ${minutes}m`);
        } else {
          setTimeLeft(`${minutes}m`);
        }
        setIsOverdue(false);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [todo.dueDate]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'danger';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'secondary';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Work': return 'success';
      case 'Personal': return 'info';
      case 'Shopping': return 'warning';
      default: return 'secondary';
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDeleteTodo(todo.id);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="todo-content">
        <div className="todo-header">
          <div className="todo-checkbox">
            <button
              className={`btn btn-sm ${todo.completed ? 'btn-success' : 'btn-outline-secondary'}`}
              onClick={() => onToggleComplete(todo.id)}
            >
              {todo.completed && <FaCheck />}
            </button>
          </div>
          
          <div className="todo-title-section">
            <h6 className={`todo-title ${todo.completed ? 'text-decoration-line-through' : ''}`}>
              {todo.title}
            </h6>
            {todo.description && (
              <p className={`todo-description ${todo.completed ? 'text-decoration-line-through' : ''}`}>
                {todo.description}
              </p>
            )}
          </div>

          <div className="todo-meta">
            <div className="todo-badges">
              <span className={`badge bg-${getCategoryColor(todo.category)} me-1`}>
                <FaTag className="me-1" />
                {todo.category}
              </span>
              
              <span className={`badge bg-${getPriorityColor(todo.priority)} me-1`}>
                <FaFlag className="me-1" />
                {todo.priority}
              </span>

              {timeLeft && (
                <span className={`badge ${isOverdue ? 'bg-danger' : 'bg-primary'}`}>
                  <FaClock className="me-1" />
                  {timeLeft}
                </span>
              )}
            </div>
          </div>
        </div>

        {isOverdue && !todo.completed && (
          <div className="overdue-warning">
            <FaExclamationTriangle className="me-1" />
            This task is overdue!
          </div>
        )}

        <div className="todo-actions">
          <button
            className="btn btn-sm btn-outline-primary me-2"
            onClick={() => onStartEditing(todo)}
            disabled={isEditing}
          >
            <FaEdit className="me-1" />
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={handleDelete}
          >
            <FaTrash className="me-1" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
