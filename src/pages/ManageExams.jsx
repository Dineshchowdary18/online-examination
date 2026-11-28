
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

function ManageExams() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const [exams, setExams] = useState(() =>
    JSON.parse(localStorage.getItem('exams') || '[]')
  );

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this exam?')) {
      return;
    }

    const updatedExams = exams.filter((exam) => exam.id !== id);

    setExams(updatedExams);
    localStorage.setItem('exams', JSON.stringify(updatedExams));
  };

  const handleEdit = (exam) => {
    navigate(`/edit-exam/${exam.id}`);
  };

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          Online Examination
        </span>

        <button
          className="btn btn-light"
          onClick={() => navigate('/admin-dashboard')}
        >
          Back to Dashboard
        </button>
      </nav>

      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Manage Examinations</h2>

          <button
            className="btn btn-primary"
            onClick={() => navigate('/create-exam')}
          >
            Create Exam
          </button>
        </div>

        {exams.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h5>No examinations created yet</h5>
          </div>
        ) : (
          <div className="card border-0 shadow-sm p-4">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Exam Title</th>
                    <th>Subject</th>
                    <th>Duration</th>
                    <th>Questions</th>
                    <th>Total Marks</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {exams.map((exam, index) => (
                    <tr key={exam.id}>
                      <td>{index + 1}</td>
                      <td>{exam.title}</td>
                      <td>{exam.subject}</td>
                      <td>{exam.duration} min</td>
                      <td>{exam.questions?.length || 0}</td>
                      <td>{exam.totalMarks}</td>
                      <td>
                        <span
                          className={`badge ${
                            exam.status === 'Published'
                              ? 'bg-success'
                              : 'bg-secondary'
                          }`}
                        >
                          {exam.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(exam)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(exam.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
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

export default ManageExams;
