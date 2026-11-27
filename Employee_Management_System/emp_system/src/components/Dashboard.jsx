import React from 'react';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Active Employees</h3>
          <p>100</p>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <p>5</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
