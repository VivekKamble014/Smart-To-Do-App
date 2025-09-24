import React from 'react';
import { FaCheckCircle, FaClock, FaExclamationTriangle, FaListAlt, FaTrash } from 'react-icons/fa';

const Header = ({ stats, onClearStorage }) => {
  return (
    <header className="app-header">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="header-title">
              <FaListAlt className="header-icon" />
              <h1>Smart To-Do List</h1>
              <button 
                className="btn btn-sm btn-outline-light ms-3"
                onClick={onClearStorage}
                title="Clear all data (Debug)"
              >
                <FaTrash />
              </button>
            </div>
          </div>
          <div className="col-md-6">
            <div className="stats-container">
              <div className="row g-2">
                <div className="col-6 col-sm-3">
                  <div className="stat-card total">
                    <FaListAlt className="stat-icon" />
                    <div className="stat-content">
                      <span className="stat-number">{stats.total}</span>
                      <span className="stat-label">Total</span>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-sm-3">
                  <div className="stat-card completed">
                    <FaCheckCircle className="stat-icon" />
                    <div className="stat-content">
                      <span className="stat-number">{stats.completed}</span>
                      <span className="stat-label">Done</span>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-sm-3">
                  <div className="stat-card pending">
                    <FaClock className="stat-icon" />
                    <div className="stat-content">
                      <span className="stat-number">{stats.pending}</span>
                      <span className="stat-label">Pending</span>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-sm-3">
                  <div className="stat-card overdue">
                    <FaExclamationTriangle className="stat-icon" />
                    <div className="stat-content">
                      <span className="stat-number">{stats.overdue}</span>
                      <span className="stat-label">Overdue</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
