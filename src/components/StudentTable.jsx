import React from "react";

function StudentTable({ students }) {
  return (
    <table border="1" width="100%">
      <tr>
        <th>S.No</th>
        <th>Name</th>
        <th>Roll Number</th>
      </tr>

      {students.map((s, index) => (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{s.name}</td>
          <td>{s.roll}</td>
        </tr>
      ))}
    </table>
  );
}

export default StudentTable;
