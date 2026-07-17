import React from "react";

const EmployeeList = ({ employees, onEdit, onDelete }) => {
  if (employees.length === 0) {
    return <p className="empty-state">No employee records yet. Add one above to get started.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Employee ID</th>
            <th>Designation</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.mobileNumber}</td>
              <td>{emp.employeeId}</td>
              <td>{emp.designation}</td>
              <td>{emp.age}</td>
              <td className="actions-cell">
                <button className="btn btn-small btn-edit" onClick={() => onEdit(emp)}>
                  Edit
                </button>
                <button
                  className="btn btn-small btn-delete"
                  onClick={() => onDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
