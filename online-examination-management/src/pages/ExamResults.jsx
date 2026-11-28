
import { Navigate, useNavigate } from 'react-router-dom';

function ExamResults() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const results = JSON.parse(
    localStorage.getItem('results') || '[]'
  );

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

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
        <h2 className="fw-bold mb-2">Examination Results</h2>

        <p className="text-secondary mb-4">
          View the performance of students in examinations.
        </p>

        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4">
              <h6 className="text-secondary">Total Attempts</h6>
              <h2 className="fw-bold">{results.length}</h2>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h5>No examination results available</h5>
            <p className="text-secondary mb-0">
              Results will appear after students submit examinations.
            </p>
          </div>
        ) : (
          <div className="card border-0 shadow-sm p-4">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Exam</th>
                    <th>Score</th>
                    <th>Percentage</th>
                    <th>Status</th>
                    <th>Submitted At</th>
                  </tr>
                </thead>

                <tbody>
                  {results.map((result, index) => {
                    const percentage =
                      result.totalMarks > 0
                        ? (result.score / result.totalMarks) * 100
                        : 0;

                    const passed = percentage >= 40;

                    return (
                      <tr key={result.id}>
                        <td>{index + 1}</td>
                        <td>{result.studentName}</td>
                        <td>{result.studentEmail}</td>
                        <td>{result.examTitle}</td>
                        <td>
                          {result.score} / {result.totalMarks}
                        </td>
                        <td>{percentage.toFixed(1)}%</td>
                        <td>
                          <span
                            className={`badge ${
                              passed ? 'bg-success' : 'bg-danger'
                            }`}
                          >
                            {passed ? 'Pass' : 'Fail'}
                          </span>
                        </td>
                        <td>{result.submittedAt}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamResults;
