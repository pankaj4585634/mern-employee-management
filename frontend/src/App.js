import React, { useState, useEffect } from "react";
import "./App.css";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import * as employeeApi from "./api/employeeApi";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await employeeApi.getAllEmployees();
      setEmployees(res.data.data);
    } catch (error) {
      showMessage("Failed to fetch employees. Is the backend server running?", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3500);
  };

  const handleAddOrUpdate = async (formData) => {
    try {
      if (editingEmployee) {
        await employeeApi.updateEmployee(editingEmployee._id, formData);
        showMessage("Employee updated successfully", "success");
        setEditingEmployee(null);
      } else {
        await employeeApi.createEmployee(formData);
        showMessage("Employee added successfully", "success");
      }
      fetchEmployees();
    } catch (error) {
      const errMsg = error.response?.data?.message || "Something went wrong";
      showMessage(errMsg, "error");
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditingEmployee(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee record?")) return;
    try {
      await employeeApi.deleteEmployee(id);
      showMessage("Employee deleted successfully", "success");
      fetchEmployees();
    } catch (error) {
      showMessage("Failed to delete employee", "error");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Employee Management System</h1>
        <p>MERN Stack · MVC Architecture</p>
      </header>

      {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <EmployeeForm
        onSubmit={handleAddOrUpdate}
        editingEmployee={editingEmployee}
        onCancelEdit={handleCancelEdit}
      />

      <section className="list-section">
        <h2>Employee Records</h2>
        {loading ? <p>Loading employees...</p> : (
          <EmployeeList employees={employees} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </section>
    </div>
  );
}

export default App;
