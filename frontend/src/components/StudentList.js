import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/api";
import "../App.css";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    getStudents().then((data) => {
      setStudents(data);
    });
  };

  const handleDelete = (id) => {
    deleteStudent(id).then(() => loadStudents());
  };

  return (
    <div className="student-list-wrap">
      <h2 className="title">Student Dashboard</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-row">
                No students available. Add a student to see them here.
              </td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id} className="row">
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>
                  <button onClick={() => handleDelete(s.id)} className="delete-btn">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;