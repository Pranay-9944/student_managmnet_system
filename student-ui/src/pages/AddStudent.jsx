import { useState } from "react";
import "./AddStudent.css";

function AddStudent() {
  const [student, setStudent] = useState({
    first_name: "",
    last_name: "",
    email: ""
  });

  function handleChange(e) {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:8080/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    }).then(() => {
      setStudent({
        first_name: "",
        last_name: "",
        email: ""
      });
    });
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Add Student</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="first_name"
            value={student.first_name}
            onChange={handleChange}
            placeholder="First Name"
          />

          <input
            name="last_name"
            value={student.last_name}
            onChange={handleChange}
            placeholder="Last Name"
          />

          <input
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="Email"
          />

          <button type="submit">
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
