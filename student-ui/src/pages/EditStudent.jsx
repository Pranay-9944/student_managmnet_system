import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./AddStudent.css";   // reuse same style

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    first_name: "",
    last_name: "",
    email: ""
  });

  useEffect(() => {
    fetch(`http://localhost:8080/api/students/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data));
  }, [id]);

  function handleChange(e) {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch(`http://localhost:8080/api/students/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    }).then(() => {
      navigate("/");
    });
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Edit Student</h2>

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
            Update Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditStudent;
