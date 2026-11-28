
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

function ManageStudents() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const [students] = useState(() =>
    JSON.parse(localStorage.getItem('students') || '[]')
  );

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-vh-100 bg-light">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">
          Student Management
        </span>

        <button
          className="btn btn-outline-light"
          onClick={() => navigate('/admin-dashboard')}
        >
          Back to Dashboard
        </button>
      </nav>

      <div className="container py-5">

        {/* Page Heading */}
        <div className="mb-4">
          <h2 className="fw-bold">Manage Students</h2>
          <p className="text-secondary">
            View all registered students.
          </p>
        </div>

        {/* Student Count */}
        <div className="card border-0 shadow-sm p-4 mb-4">
          <h6 className="text-secondary">Total Registered Students</h6>
          <h2 className="fw-bold">{students.length}</h2>
        </div>

        {/* Students Table */}
        {students.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h5>No students registered yet.</h5>
            <p className="text-secondary mb-0">
              Registered students will appear here.
            </p>
          </div>
        ) : (
          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>S.No</th>
                    <th>Student Name</th>
                    <th>Email Address</th>
                    <th>Branch of Study</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student, index) => (
                    <tr key={student.id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">
                        {student.name}
                      </td>
                      <td>{student.email}</td>
                      <td>{student.branch}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ManageStudents;
