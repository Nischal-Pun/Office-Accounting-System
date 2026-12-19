
import { useState } from "react";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  const handleAddStudent = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name,
      email,
      phone,
      course
    };

    setStudents([...students, newStudent]);

    setName("");
    setEmail("");
    setPhone("");
    setCourse("");

    alert("Student added successfully!");
  };

  return (
    <div className="students-page">

      <div className="students-header">
        <h1>Student Management</h1>
        <p>Manage and monitor your registered students.</p>
      </div>

      <form className="students-form" onSubmit={handleAddStudent}>
        <h2>Add New Student</h2>

        <div className="students-inputs">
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
            placeholder="Course / Program"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="add-student-btn">
          + Add Student
        </button>
      </form>

      <div className="students-list">
        <h2>Students List</h2>

        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="students-empty">
                  No students added yet.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.course}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Students;
