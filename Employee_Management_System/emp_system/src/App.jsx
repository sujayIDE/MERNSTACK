
import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';

function App() {
  return (
    <div>
      <Navbar />

      <div className="main-container">
        <Sidebar />
        <Dashboard />
        <EmployeeList/>
      </div>
    </div>
  );
}

export default App;
