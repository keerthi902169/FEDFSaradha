import React, { useState } from "react";

function StudentForm({ students, setStudents }) {

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudents([...students, { name, roll }]);
    setName("");
    setRoll("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Student Name: </label>
      <input value={name} onChange={(e) => setName(e.target.value)} />

      <br /><br />

      <label>Roll Number: </label>
      <input value={roll} onChange={(e) => setRoll(e.target.value)} />

      <br /><br />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;
