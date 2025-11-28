import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

  const [students, setStudents] = useState([]);

  return (
    <div>
      <h1>Student Management App</h1>

      <StudentForm setStudents={setStudents} students={students} />

      <StudentTable students={students} />
    </div>
  );
}

export default App;
