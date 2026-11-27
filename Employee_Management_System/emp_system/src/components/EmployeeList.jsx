import React from 'react';

const EmployeeList = () => {

  const employees = [
    {
      id: 101,
      name: "Sujay",
      email: "sujay@gmail.com",
      department: "IT",
      salary: 45000
    },
    {
      id: 102,
      name: "Rahul",
      email: "rahul@gmail.com",
      department: "HR",
      salary: 35000
    },
    {
      id: 103,
      name: "Ajay",
      email: "ajay@gmail.com",
      department: "Finance",
      salary: 40000
    }
  ];

  return (
    <div className="employee-list">
      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;