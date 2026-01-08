import { useState } from 'react'
import { useId } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function StudentCrudApp() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: useId(), name: "", email: "", major: "" });
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.major) return;

    if (isEditing) {
      setStudents(
        students.map((stu) => (stu.id === form.id ? form : stu))
      );
      setIsEditing(false);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }

    setForm({ id: null, name: "", email: "", major: "" });
  };

  const handleEdit = (student) => {
    setForm(student);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  return (
    <div className="container">
      <h1 className="stu-mangement">Student Management</h1>

      <form onSubmit={handleSubmit} className="student-from">
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          className="input-student"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="input-student"
        />
        <input
          name="major"
          placeholder="Major"
          value={form.major}
          onChange={handleChange}
          className="input-student"
        />
        <button type="submit" className="add-update-btn">
          {isEditing ? "Update" : "Add"} Student
        </button>
      </form>

      <table className="table-container">
        <thead>
          <tr className="tr-container">
            <th className="th-container">#</th>
            <th className="th-container">Name</th>
            <th className="th-container">Email</th>
            <th className="th-container">Major</th>
            <th className="th-container">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td className="td-container">{stu.id}</td>
              <td className="td-container">{stu.name}</td>
              <td className="td-container">{stu.email}</td>
              <td className="td-container">{stu.major}</td>
              <td className="td-container">
                <button
                  onClick={() => handleEdit(stu)}
                  className="edit-del-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(stu.id)}
                  className="edit-del-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

