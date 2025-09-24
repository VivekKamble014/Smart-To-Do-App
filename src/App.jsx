import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import CategoryFilter from './components/CategoryFilter';
import Header from './components/Header';

function App() {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingTodo, setEditingTodo] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage on component mount
  useEffect(() => {
    const loadTodos = () => {
      try {
        const savedTodos = localStorage.getItem('smart-todos');
        if (savedTodos) {
          const parsedTodos = JSON.parse(savedTodos);
          if (Array.isArray(parsedTodos)) {
            setTodos(parsedTodos);
            console.log('Loaded todos from localStorage:', parsedTodos);
          }
        }
      } catch (error) {
        console.error('Error parsing todos from localStorage:', error);
        localStorage.removeItem('smart-todos');
      } finally {
        setIsLoaded(true);
      }
    };

    loadTodos();
  }, []);

  // Save todos to localStorage whenever todos change (but only after initial load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('smart-todos', JSON.stringify(todos));
      console.log('Saved todos to localStorage:', todos);
    }
  }, [todos, isLoaded]);

  // Filter todos based on selected category
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredTodos(todos);
    } else {
      setFilteredTodos(todos.filter(todo => todo.category === selectedCategory));
    }
  }, [todos, selectedCategory]);

  // Add new todo
  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now().toString(),
      ...todoData,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
    
    toast.success('Todo added successfully!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  // Update existing todo
  const updateTodo = (id, updatedData) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, ...updatedData } : todo
    ));
    setEditingTodo(null);
    
    toast.success('Todo updated successfully!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    
    toast.error('Todo deleted!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  // Toggle todo completion
  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Start editing todo
  const startEditing = (todo) => {
    setEditingTodo(todo);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingTodo(null);
  };

  // Get statistics
  const getStats = () => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    const overdue = todos.filter(todo => {
      if (todo.completed || !todo.dueDate) return false;
      return new Date(todo.dueDate) < new Date();
    }).length;

    return { total, completed, pending, overdue };
  };

  const stats = getStats();

  // Debug function to clear localStorage
  const clearStorage = () => {
    localStorage.removeItem('smart-todos');
    setTodos([]);
    toast.info('Storage cleared!', {
      position: "top-right",
      autoClose: 2000,
    });
  };

  // Show loading state while data is being loaded
  if (!isLoaded) {
    return (
      <div className="app">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading your todos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header stats={stats} onClearStorage={clearStorage} />
      
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="main-content">
              <div className="row">
                <div className="col-lg-4 col-md-6 mb-4">
                  <AddTodo 
                    onAddTodo={addTodo}
                    editingTodo={editingTodo}
                    onUpdateTodo={updateTodo}
                    onCancelEditing={cancelEditing}
                  />
                </div>
                
                <div className="col-lg-8 col-md-6">
                  <CategoryFilter 
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                  
                  <TodoList 
                    todos={filteredTodos}
                    onToggleComplete={toggleComplete}
                    onDeleteTodo={deleteTodo}
                    onStartEditing={startEditing}
                    editingTodo={editingTodo}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default App;