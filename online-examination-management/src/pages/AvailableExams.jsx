
import { Navigate, useNavigate } from 'react-router-dom';

function AvailableExams() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const exams = JSON.parse(
    localStorage.getItem('exams') || '[]'
  );

  if (!currentUser || currentUser.role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  const publishedExams = exams.filter(
    (exam) => exam.status === 'Published'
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

        <div className="mb-4">
          <h2 className="fw-bold">Available Examinations</h2>
          <p className="text-secondary">
            View examinations published by your administrator.
          </p>
        </div>

        {publishedExams.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h5>No examinations available</h5>
            <p className="text-secondary mb-0">
              Published examinations will appear here.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {publishedExams.map((exam) => (
              <div className="col-md-6" key={exam.id}>
                <div className="card border-0 shadow-sm p-4 h-100">

                  <div className="d-flex justify-content-between align-items-start">
                    <h5 className="fw-bold">{exam.title}</h5>

                    <span className="badge bg-success">
                      Published
                    </span>
                  </div>

                  <p className="text-secondary mb-3">
                    Subject: {exam.subject}
                  </p>

                  <div className="row mb-3">
                    <div className="col-6">
                      <small className="text-secondary">
                        Duration
                      </small>
                      <p className="fw-semibold">
                        {exam.duration} minutes
                      </p>
                    </div>

                    <div className="col-6">
                      <small className="text-secondary">
                        Total Questions
                      </small>
                      <p className="fw-semibold">
                        {exam.totalQuestions}
                      </p>
                    </div>

                    <div className="col-6">
                      <small className="text-secondary">
                        Total Marks
                      </small>
                      <p className="fw-semibold">
                        {exam.totalMarks}
                      </p>
                    </div>

                    <div className="col-6">
                      <small className="text-secondary">
                        Exam Date
                      </small>
                      <p className="fw-semibold">
                        {exam.examDate}
                      </p>
                    </div>
                  </div>

                  <button
  className="btn btn-primary w-100 mt-auto"
  onClick={() => navigate(`/take-exam/${exam.id}`)}
>
  Start Exam
</button>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default AvailableExams;
