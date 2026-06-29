import { useState } from "react";
import axios from "axios";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    branch: "",
    contact: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:1234/student",
        student
      );

      console.log(res.data);
      alert("Student Added");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <table align="center">
        <tbody>

<tr><td colSpan="2"><h2>ADD NEW STUDENT</h2></td></tr>

        <tr><td colSpan="2"><input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
        required
      /></td></tr>
      
        <tr><td colSpan="2"><input
        type="text"
        name="branch"
        placeholder="Branch"
        onChange={handleChange}
        required
      /></td></tr>
         <tr><td colSpan="2"> <input
        type="text"
        name="contact"
        placeholder="Contact"
        onChange={handleChange}
        required
      /></td></tr>
          <tr><td><button type="submit">Submit</button></td><td><button type="reset">Reset</button></td></tr>
      </tbody>
      </table>
    </form>
  );
}

export default StudentForm;