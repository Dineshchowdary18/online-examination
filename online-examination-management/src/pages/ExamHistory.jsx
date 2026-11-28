
import { Navigate, useNavigate } from 'react-router-dom';

function ExamHistory() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const results = JSON.parse(
    localStorage.getItem('results') || '[]'
  );

  if (!currentUser || currentUser.role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  const studentResults = results.filter(
    (result) => result.studentEmail === currentUser.email
  );

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          Online Examination
        </span>

        <button
          className="btn btn-light"
          onClick={() => navigate('/student-dashboard')}
        >
          Back to Dashboard
        </button>
      </nav>

      <div className="container py-5">
        <h2 className="fw-bold mb-2">Exam History</h2>

        <p className="text-secondary mb-4">
          View your previous examination attempts and scores.
        </p>

        {studentResults.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h5>No examination history available</h5>
            <p className="text-secondary mb-0">
              Your completed examinations will appear here.
            </p>
          </div>
        ) : (
          <div className="card border-0 shadow-sm p-4">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Exam Name</th>
                    <th>Score</th>
                    <th>Percentage</th>
                    <th>Status</th>
                    <th>Submitted At</th>
                  </tr>
                </thead>

                <tbody>
                  {studentResults.map((result, index) => {
                    const percentage =
                      result.totalMarks > 0
                        ? (result.score / result.totalMarks) * 100
                        : 0;

                    const passed = percentage >= 40;

                    return (
                      <tr key={result.id}>
                        <td>{index + 1}</td>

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

export default ExamHistory;
