import React, { useState, useEffect } from "react";

const emptyForm = {
  name: "",
  email: "",
  mobileNumber: "",
  employeeId: "",
  designation: "",
  age: "",
};

const EmployeeForm = ({ onSubmit, editingEmployee, onCancelEdit }) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        name: editingEmployee.name,
        email: editingEmployee.email,
        mobileNumber: editingEmployee.mobileNumber,
        employeeId: editingEmployee.employeeId,
        designation: editingEmployee.designation,
        age: editingEmployee.age,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, age: Number(formData.age) });
    if (!editingEmployee) setFormData(emptyForm);
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>{editingEmployee ? "Edit Employee" : "Add New Employee"}</h2>

      <div className="form-grid">
        <div className="form-group">
          <label>Employee Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Anu Sharma"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. anu@company.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="10-digit number"
            pattern="\d{10}"
            required
          />
        </div>

        <div className="form-group">
          <label>Employee ID</label>
          <input
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            placeholder="e.g. EMP1001"
            required
          />
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="e.g. Software Engineer"
            required
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="e.g. 24"
            min="18"
            max="65"
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
        {editingEmployee && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default EmployeeForm;
