import React from 'react';
import { FaBriefcase, FaHome, FaShoppingCart, FaList } from 'react-icons/fa';

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'All', label: 'All Tasks', icon: FaList, color: 'primary' },
    { id: 'Work', label: 'Work', icon: FaBriefcase, color: 'success' },
    { id: 'Personal', label: 'Personal', icon: FaHome, color: 'info' },
    { id: 'Shopping', label: 'Shopping', icon: FaShoppingCart, color: 'warning' }
  ];

  return (
    <div className="category-filter mb-4">
      <div className="card">
        <div className="card-body">
          <h6 className="card-title mb-3">Filter by Category</h6>
          <div className="row g-2">
            {categories.map(category => {
              const IconComponent = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <div key={category.id} className="col-6 col-sm-3">
                  <button
                    className={`btn btn-outline-${category.color} w-100 category-btn ${
                      isActive ? 'active' : ''
                    }`}
                    onClick={() => onCategoryChange(category.id)}
                  >
                    <IconComponent className="me-2" />
                    <span className="d-none d-sm-inline">{category.label}</span>
                    <span className="d-sm-none">{category.id}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
