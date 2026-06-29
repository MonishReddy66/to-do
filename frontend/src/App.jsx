import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TodosList from './pages/TodosList';
import TodoDetails from './pages/TodoDetails';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<TodosList />} />
            <Route path="/todo" element={<TodoDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
