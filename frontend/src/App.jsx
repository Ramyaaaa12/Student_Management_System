
import { useState, useEffect } from 'react';
import './App.css';
import Login from "./Login";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const apiFetch = (url, options = {}) => {
  return fetch(url, {
    ...options,
    credentials: "include"
  });
};

function App() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [admin, setAdmin] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const departmentCount = new Set(
  students.map((student) => student.department)
).size;

  const departmentStats = students.reduce((stats, student) => {
  const department = student.department;

  stats[department] = (stats[department] || 0) + 1;

  return stats;
}, {});

  

useEffect(() => {
  if (message) {
    const timer = setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [message]);

useEffect(() => {

  const checkAdminSession = async () => {

    try {
      const response = await apiFetch(
        "http://localhost:8081/admin/profile"
      );

      if (response.ok) {
        const data = await response.json();
        setAdmin(data);
      } else {
        setAdmin(null);
      }

    } catch (error) {
      console.error("Session check failed:", error);
      setAdmin(null);

    } finally {
      setCheckingSession(false);
    }
  };

  checkAdminSession();

}, []);

  const chartData = Object.entries(departmentStats).map(
  ([department, count]) => ({
    department,
    students: count
  })
);

const [currentPage, setCurrentPage] = useState(1);

const filteredStudents =
  selectedDepartment === 'All'
    ? students
    : students.filter(
        (student) => student.department === selectedDepartment
      );

const sortedStudents = [...filteredStudents].sort((a, b) => {
  const valueA = a[sortField].toLowerCase();
  const valueB = b[sortField].toLowerCase();

  return sortOrder === 'asc'
    ? valueA.localeCompare(valueB)
    : valueB.localeCompare(valueA);
});

const studentsPerPage = 5;

const totalPages = Math.ceil(
  sortedStudents.length / studentsPerPage
);

const startIndex = (currentPage - 1) * studentsPerPage;

const currentStudents = sortedStudents.slice(
  startIndex,
  startIndex + studentsPerPage
);



  // Fetch all students from Spring Boot
  const fetchStudents = async () => {
    try {
      const response = await fetch(
        'http://localhost:8081/students'
      );

      if (!response.ok) {
        throw new Error('Unable to fetch students');
      }

      const data = await response.json();
      setStudents(data);
      setCurrentPage(1);
      setError('');

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // Run when the component first loads
  useEffect(() => {
    fetchStudents();
  }, []);

  // Search students by name
    const handleSearch = async () => {
      try {
        setLoading(true);

    const response = await apiFetch(
      `http://localhost:8081/students/search?name=${encodeURIComponent(searchTerm)}`
    );

    if (!response.ok) {
      throw new Error('Unable to search students');
    }

    const data = await response.json();

    setStudents(data);
    setCurrentPage(1);
    setError('');

  } catch (error) {
    setError(error.message);

  } finally {
    setLoading(false);
  }
};

const handleExport = () => {
  const headers = ['ID', 'Name', 'Email', 'Department'];

  const csvRows = students.map((student) => [
    student.id,
    student.name,
    student.email,
    student.department
  ]);

  const csvContent = [
    headers.join(','),
    ...csvRows.map((row) =>
      row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'students.csv';
  link.click();

  URL.revokeObjectURL(url);
};

//HANDLE EDIT
const handleEdit = (student) => {
  setEditingId(student.id);
  setName(student.name);
  setEmail(student.email);
  setDepartment(student.department);
};

const handleView = (student) => {
  setSelectedStudent(student);
};

//handle cancel edit
const handleCancelEdit = () => {
  setEditingId(null);
  setName('');
  setEmail('');
  setDepartment('');
  setMessage('');
  setMessageType('');
};

const handleResetFilters = () => {
  setSearchTerm('');
  setSelectedDepartment('All');
  setSortField('name');
  setSortOrder('asc');
  setCurrentPage(1);

  fetchStudents();
};

//HANDLE DELETE
const handleDelete = async (id) => {

  const confirmDelete = window.confirm(
    'Are you sure you want to delete this student?'
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await apiFetch(
      `http://localhost:8081/students/${id}`,
      {
        method: 'DELETE'
      }
    );

    if (!response.ok) {
      throw new Error('Failed to delete student');
    }

    setMessage('Student deleted successfully!');
    setMessageType('success');

    fetchStudents();

  } catch (error) {
  setMessage(error.message);
  setMessageType('error');
}
};

  // Add a new student
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (editingId) {
  const confirmUpdate = window.confirm(
    'Are you sure you want to update this student?'
  );

  if (!confirmUpdate) {
    return;
  }
}

  // Validate student name
if (name.trim().length < 3) {
  setMessage('Student name must contain at least 3 characters.');
  setMessageType('error');
  return;
}

// Validate email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
  setMessage('Please enter a valid email address.');
  setMessageType('error');
  return;
}

// Validate department
if (department.trim() === '') {
  setMessage('Department cannot be empty.');
  setMessageType('error');
  return;
}

  const student = {
    name,
    email,
    department
  };

  try {
    const url = editingId
      ? `http://localhost:8081/students/${editingId}`
      : 'http://localhost:8081/students';

    const method = editingId ? 'PUT' : 'POST';

    const response = await apiFetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error('Unable to save student');
    }

    setMessage(
  editingId
    ? 'Student updated successfully!'
    : 'Student added successfully!'
);

setMessageType('success');

    setName('');
    setEmail('');
    setDepartment('');
    setEditingId(null);

    fetchStudents();

  } catch (error) {
  setMessage(error.message);
  setMessageType('error');
}
};



  return (
  <>
  {checkingSession ? (
    <div className="loading-container">
      Checking Admin session...
    </div>
  ) : !admin ? (
    <Login onLoginSuccess={(data) => setAdmin(data)} />
    ) : (

      // Dashboard JSX goes here
      <div className="app">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <h2>Student Admin</h2>

          <nav>
            <a href="#dashboard">Dashboard</a>
            <a href="#student-form">Manage Students</a>
            <a href="#student-list">Student List</a>
            <a href="#department-summary">Departments</a>
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">

          {/* TOP NAVBAR */}
          <header className="top-navbar">
            <div>
              <h2>Admin Dashboard</h2>
              <p>Welcome back, {admin.name || "Administrator"}!</p>
            </div>

            <div className="admin-profile">
              <div className="admin-avatar">
                {(admin.name || "A").charAt(0).toUpperCase()}
              </div>

              <span>{admin.name || "Administrator"}</span>

              <button
                type="button"
                onClick={() =>
                  alert(
                    `Admin Profile\n\nName: ${admin.name}\nEmail: ${admin.email}`
                  )
                }
              >
                Profile
              </button>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await fetch("http://localhost:8081/admin/logout", {
                      method: "POST",
                      credentials: "include"
                    });

                    setAdmin(null);
                    setStudents([]);
                    setSelectedStudent(null);
                    setEditingId(null);
                    setName("");
                    setEmail("");
                    setDepartment("");
                  } catch (error) {
                    alert("Unable to logout. Please try again.");
                  }
                }}
              >
                Logout
              </button>
            </div>
          </header>

          {/* DASHBOARD */}
          <section id="dashboard">

            <h2>Dashboard Overview</h2>

            <div className="dashboard-cards">
              <div className="card">
                <h3>Total Students</h3>
                <h2>{students.length}</h2>
              </div>

              <div className="card">
                <h3>Total Departments</h3>
                <h2>{departmentCount}</h2>
              </div>
            </div>

            {/* DEPARTMENT CHART */}
            <div id="department-summary" className="student-list">
              <h2>Department Overview</h2>

              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="department" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar
                      dataKey="students"
                      fill="#3B82F6"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p>No department data available.</p>
              )}
            </div>
          </section>

          {/* SUCCESS / ERROR MESSAGE */}
          {message && (
            <div className={`message ${messageType}`}>
              {message}
            </div>
          )}

          {/* ADD / UPDATE STUDENT FORM */}
          <section id="student-form" className="student-form">
            <h2>
              {editingId ? "Update Student" : "Add New Student"}
            </h2>

            <form onSubmit={handleSubmit}>
              <label>Student Name</label>

              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter student email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Department</label>

              <input
                type="text"
                placeholder="Enter department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
              />

              <button type="submit">
                {editingId ? "Update Student" : "Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </form>
          </section>

          {/* STUDENT LIST */}
          <section id="student-list" className="student-list">

            <h2>Student Management</h2>

            {/* SEARCH */}
            <div className="search-box">
              <input
                type="text"
                placeholder="Search student by name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <button
                type="button"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>

            {/* FILTER AND SORT */}
            <div className="filter-controls">

              <div className="sorting-controls">
                <label>Department:</label>

                <select
                  value={selectedDepartment}
                  onChange={(e) => {
                    setSelectedDepartment(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="All">All Departments</option>

                  {[...new Set(students.map((s) => s.department))].map(
                    (dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="sorting-controls">
                <label>Sort By:</label>

                <select
                  value={sortField}
                  onChange={(e) => setSortField(e.target.value)}
                >
                  <option value="name">Name</option>
                  <option value="department">Department</option>
                </select>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleResetFilters}
              >
                Reset
              </button>

              <button
                type="button"
                onClick={fetchStudents}
              >
                Refresh
              </button>

              <button
                type="button"
                onClick={handleExport}
              >
                Export CSV
              </button>
            </div>

            {/* LOADING AND ERROR */}
            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading students...</p>
              </div>
            ) : error ? (
              <div className="empty-state">
                <p>{error}</p>
                <button type="button" onClick={fetchStudents}>
                  Try Again
                </button>
              </div>
            ) : sortedStudents.length === 0 ? (
              <div className="empty-state">
                <p>No students found.</p>
              </div>
            ) : (
              <>
                {/* TABLE */}
                <div className="student-lst">
                  <table className="student-list1">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {currentStudents.map((student) => (
                        <tr key={student.id}>
                          <td>{student.id}</td>
                          <td>{student.name}</td>
                          <td>{student.email}</td>
                          <td>{student.department}</td>

                          <td>
                            <button
                              type="button"
                              onClick={() => handleView(student)}
                            >
                              View
                            </button>

                            <button
                              type="button"
                              onClick={() => handleEdit(student)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(student.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* PAGINATION */}
                <div className="pagination">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>

                  <span>
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              </>
            )}
          </section>

          {/* STUDENT DETAILS MODAL */}
          {selectedStudent && (
            <div className="student-modal">
              <div className="student-modal-content">
                <h2>Student Details</h2>

                <p>
                  <strong>ID:</strong> {selectedStudent.id}
                </p>

                <p>
                  <strong>Name:</strong> {selectedStudent.name}
                </p>

                <p>
                  <strong>Email:</strong> {selectedStudent.email}
                </p>

                <p>
                  <strong>Department:</strong> {selectedStudent.department}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    )}
  </>
);
}


export default App;
