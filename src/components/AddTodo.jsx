import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTimes, FaCalendarAlt, FaTag } from 'react-icons/fa';

const AddTodo = ({ onAddTodo, editingTodo, onUpdateTodo, onCancelEditing }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Personal',
    dueDate: '',
    priority: 'Medium'
  });

  useEffect(() => {
    if (editingTodo) {
      setFormData({
        title: editingTodo.title,
        description: editingTodo.description || '',
        category: editingTodo.category,
        dueDate: editingTodo.dueDate ? editingTodo.dueDate.split('T')[0] : '',
        priority: editingTodo.priority || 'Medium'
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'Personal',
        dueDate: '',
        priority: 'Medium'
      });
    }
  }, [editingTodo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      return;
    }

    const todoData = {
      ...formData,
      dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null
    };

    if (editingTodo) {
      onUpdateTodo(editingTodo.id, todoData);
    } else {
      onAddTodo(todoData);
    }
  };

  const handleCancel = () => {
    onCancelEditing();
  };

  return (
    <div className="add-todo-container">
      <div className="card add-todo-card">
        <div className="card-header">
          <h5 className="card-title mb-0">
            {editingTodo ? (
              <>
                <FaEdit className="me-2" />
                Edit Todo
              </>
            ) : (
              <>
                <FaPlus className="me-2" />
                Add New Todo
              </>
            )}
          </h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="title" className="form-label">
                Title <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter todo title..."
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                Description
              </label>
              <textarea
                className="form-control"
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description (optional)..."
                rows="3"
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="category" className="form-label">
                  <FaTag className="me-1" />
                  Category
                </label>
                <select
                  className="form-select"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Personal">Personal</option>
                  <option value="Work">Work</option>
                  <option value="Shopping">Shopping</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="priority" className="form-label">
                  Priority
                </label>
                <select
                  className="form-select"
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="dueDate" className="form-label">
                <FaCalendarAlt className="me-1" />
                Due Date
              </label>
              <input
                type="date"
                className="form-control"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
              {editingTodo && (
                <button
                  type="button"
                  className="btn btn-outline-secondary me-md-2"
                  onClick={handleCancel}
                >
                  <FaTimes className="me-1" />
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="btn btn-primary"
              >
                {editingTodo ? (
                  <>
                    <FaEdit className="me-1" />
                    Update Todo
                  </>
                ) : (
                  <>
                    <FaPlus className="me-1" />
                    Add Todo
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
