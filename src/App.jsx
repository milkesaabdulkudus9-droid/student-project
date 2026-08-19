import { useState } from "react";
import "./App.css";

const initialStudents = [
  {
    id: 1,
    name: "Ali Mohamed",
    subject: "Biology",
    grade: 92,
  },
  {
    id: 2,
    name: "Sara Ahmed",
    subject: "Chemistry",
    grade: 87,
  },
  {
    id: 3,
    name: "John Davis",
    subject: "Physics",
    grade: 76,
  },
  {
    id: 4,
    name: "Maya Hassan",
    subject: "Mathematics",
    grade: 64,
  }, 
   {
    id: 5,
    name: "sudesi",
    subject: "Biology",
    grade: 95,
  },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");

  const average =
    students.length > 0
      ? students.reduce((sum, student) => sum + student.grade, 0) /
        students.length
      : 0;

  const passed = students.filter(
    (student) => student.grade >= 50
  ).length;

  const failed = students.filter(
    (student) => student.grade < 50
  ).length;

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  function addStudent(event) {
    event.preventDefault();

    if (!name || !subject || !grade) {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      subject: subject,
      grade: Number(grade),
    };

    setStudents([...students, newStudent]);

    setName("");
    setSubject("");
    setGrade("");
    setShowForm(false);
  }

  function deleteStudent(id) {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  }

  return (
    <div className="app">

      <header className="header">

        <div>
          <div className="label">
            ACADEMIC SYSTEM
          </div>

          <h1>Student Portal</h1>

          <p>
            Manage students and monitor academic performance.
          </p>
        </div>

        <div className="badge">
          STUDENT HUB
        </div>

      </header>


      <main className="container">

        <section className="stats">

          <div className="stat">
            <span>Total Students</span>
            <strong>{students.length}</strong>
          </div>

          <div className="stat">
            <span>Average Grade</span>
            <strong>{average.toFixed(1)}%</strong>
          </div>

          <div className="stat">
            <span>Passed</span>
            <strong>{passed}</strong>
          </div>

          <div className="stat">
            <span>Failed</span>
            <strong>{failed}</strong>
          </div>

        </section>


        <section className="toolbar">

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <button
            onClick={() =>
              setShowForm(!showForm)
            }
          >
            + Add Student
          </button>

        </section>


        {showForm && (

          <section className="form-card">

            <h2>Add Student</h2>

            <form onSubmit={addStudent}>

              <input
                type="text"
                placeholder="Student name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
              />

              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(event) =>
                  setSubject(event.target.value)
                }
              />

              <input
                type="number"
                placeholder="Grade"
                min="0"
                max="100"
                value={grade}
                onChange={(event) =>
                  setGrade(event.target.value)
                }
              />

              <button type="submit">
                Add Student
              </button>

            </form>

          </section>

        )}


        <section className="students">

          <div className="section-title">

            <div>
              <div className="label">
                DIRECTORY
              </div>

              <h2>Students</h2>
            </div>

            <span>
              {filteredStudents.length} students
            </span>

          </div>


          <div className="student-list">

            {filteredStudents.map((student) => (

              <div
                className="student"
                key={student.id}
              >

                <div className="avatar">
                  {student.name.charAt(0)}
                </div>


                <div
  className="student-info"
  onClick={() => alert(
    `Student: ${student.name}\nSubject: ${student.subject}\nGrade: ${student.grade}%\nStatus: ${
      student.grade >= 50 ? "Passed" : "Failed"
    }`
  )}
  style={{ cursor: "pointer" }}
>
  <h3>{student.name}</h3>

  <p>{student.subject}</p>
</div>

                


                <div className="grade">

                  <strong>
                    {student.grade}%
                  </strong>

                  <span
                    className={
                      student.grade >= 50
                        ? "passed"
                        : "failed"
                    }
                  >
                    {student.grade >= 50
                      ? "PASSED"
                      : "FAILED"}
                  </span>

                </div>


                <button
                  className="delete"
                  onClick={() =>
                    deleteStudent(student.id)
                  }
                >
                  Delete
                </button>

              </div>

            ))}


            {filteredStudents.length === 0 && (

              <div className="empty">
                No students found.
              </div>

            )}

          </div>

        </section>


        <footer>

          <span>
            Student Portal
          </span>

          <span>
            Built with React
          </span>

        </footer>

      </main>

    </div>
  );
}

export default App;