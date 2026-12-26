
import { useState } from "react";
import "./Employee.css";

function Employee() {
  const [employees, setEmployees] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");

  const handleAddEmployee = (e) => {
    e.preventDefault();

    const newEmployee = {
      id: Date.now(),
      name,
      email,
      phone,
      department,
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setEmail("");
    setPhone("");
    setDepartment("");

    alert("Employee added successfully!");
  };

  return (
    <div className="employee-page">
<<<<<<< HEAD

      {/* Header */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
      <div className="employee-header">
        <h1>Employee Management</h1>
        <p>Manage and monitor your registered employees.</p>
      </div>

<<<<<<< HEAD
      {/* Add Employee Form */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
      <form
        className="employee-form"
        onSubmit={handleAddEmployee}
      >
        <h2>Add New Employee</h2>

        <div className="employee-inputs">

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />

        </div>

        <button type="submit" className="add-employee-btn">
          + Add Employee
        </button>
      </form>
<<<<<<< HEAD

      {/* Employee List */}
=======
>>>>>>> 53173023a6ae3dba593e77251426f85814def290
      <div className="employee-list">
        <h2>Employees List</h2>

        <table className="employee-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="4" className="employee-empty">
                  No employees added yet.
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.department}</td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Employee;
