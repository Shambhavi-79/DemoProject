import { useEffect, useState } from "react";
import axios from "axios";

function StudentList() {

  const [students, setStudents] = useState([]);

  const [editData, setEditData] = useState({
    name: "",
    branch: "",
    contact: ""
  });

  const [editId, setEditId] = useState(null);

  // READ
  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:1234/student"
      );
      setStudents(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // DELETE
  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        `http://localhost:1234/student/${id}`
      );

      fetchStudents();

    } catch (error) {
      console.log(error);
    }
  };

  // LOAD DATA FOR EDIT
  const handleEdit = (student) => {

    setEditId(student._id);

    setEditData({
      name: student.name,
      branch: student.branch,
      contact: student.contact
    });
  };

  // UPDATE
  const updateStudent = async () => {

    try {

      await axios.put(
        `http://localhost:1234/student/${editId}`,
        editData
      );

      alert("Updated");

      setEditId(null);

      fetchStudents();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h2>Student List</h2>

      {
        students.map((student) => (

          <div
            key={student._id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px"
            }}
          >

            <h3>{student.name}</h3>

            <p>{student.branch}</p>

            <p>{student.contact}</p>

            <button
              onClick={() => handleEdit(student)}
            >
              Edit
            </button>

            <button
              onClick={() =>
                deleteStudent(student._id)
              }
            >
              Delete
            </button>

          </div>
        ))
      }

      {
        editId && (
          <>
            <h2>Update Student</h2>

            <input
              type="text"
              value={editData.name}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  name: e.target.value
                })
              }
            />

            <br /><br />

            <input
              type="text"
              value={editData.branch}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  branch: e.target.value
                })
              }
            />

            <br /><br />

            <input
              type="text"
              value={editData.contact}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  contact: e.target.value
                })
              }
            />

            <br /><br />

            <button
              onClick={updateStudent}
            >
              Save Changes
            </button>
          </>
        )
      }
    </>
  );
}

export default StudentList;