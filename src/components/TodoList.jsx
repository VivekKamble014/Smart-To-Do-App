import React from 'react';
import TodoItem from './TodoItem';
import { FaInbox } from 'react-icons/fa';

const TodoList = ({ todos, onToggleComplete, onDeleteTodo, onStartEditing, editingTodo }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-container">
        <div className="card">
          <div className="card-body text-center py-5">
            <FaInbox className="empty-icon mb-3" />
            <h5 className="text-muted">No todos found</h5>
            <p className="text-muted mb-0">
              {editingTodo ? 'No todos match your current filter.' : 'Add your first todo to get started!'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      <div className="card">
        <div className="card-header">
          <h5 className="card-title mb-0">
            Todo List ({todos.length} {todos.length === 1 ? 'item' : 'items'})
          </h5>
        </div>
        <div className="card-body p-0">
          <div className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggleComplete={onToggleComplete}
                onDeleteTodo={onDeleteTodo}
                onStartEditing={onStartEditing}
                isEditing={editingTodo && editingTodo.id === todo.id}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoList;
