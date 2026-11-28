
import { Navigate, useNavigate } from 'react-router-dom';

function StudentDashboard() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const exams = JSON.parse(
    localStorage.getItem('exams') || '[]'
  );

  const results = JSON.parse(
    localStorage.getItem('results') || '[]'
  );

  if (!currentUser || currentUser.role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  const publishedExams = exams.filter(
    (exam) => exam.status === 'Published'
  );

  const studentResults = results.filter(
    (result) => result.studentEmail === currentUser.email
  );

  const passedExams = studentResults.filter(
    (result) =>
      result.totalMarks > 0 &&
      (result.score / result.totalMarks) * 100 >= 40
  );

  const failedExams = studentResults.length - passedExams.length;

  const averageScore =
    studentResults.length > 0
      ? studentResults.reduce(
          (total, result) =>
            total +
            (result.totalMarks > 0
              ? (result.score / result.totalMarks) * 100
              : 0),
          0
        ) / studentResults.length
      : 0;

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const statistics = [
    {
      title: 'Available Exams',
      value: publishedExams.length,
      color: 'primary',
    },
    {
      title: 'Exams Attempted',
      value: studentResults.length,
      color: 'info',
    },
    {
      title: 'Passed Exams',
      value: passedExams.length,
      color: 'success',
    },
    {
      title: 'Failed Exams',
      value: failedExams,
      color: 'danger',
    },
    {
      title: 'Average Score',
      value: `${averageScore.toFixed(1)}%`,
      color: 'warning',
    },
  ];

  const dashboardItems = [
    {
      title: 'Available Examinations',
      description: 'Explore and attempt published examinations.',
      button: 'View Exams',
      path: '/available-exams',
    },
    {
      title: 'Exam History',
      description: 'Review your previous examination attempts and scores.',
      button: 'View History',
      path: '/exam-history',
    },
  ];

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          Online Examination
        </span>

        <button
          className="btn btn-light"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      <div className="container py-5">
        <div className="card border-0 shadow-sm p-4 mb-5">
          <h2 className="fw-bold text-dark mb-2">
            Welcome, {currentUser.name}!
          </h2>

          <p className="text-secondary mb-1">
            {currentUser.email}
          </p>

          <p className="text-secondary mb-0">
            Branch: {currentUser.branch}
          </p>
        </div>

        <h5 className="fw-bold mb-3">
          Your Performance
        </h5>

        <div className="row g-4 mb-5">
          {statistics.map((item) => (
            <div className="col-sm-6 col-lg-3" key={item.title}>
              <div className="card border-0 shadow-sm p-4 h-100">
                <p className="text-secondary mb-2">
                  {item.title}
                </p>

                <h2 className={`fw-bold text-${item.color}`}>
                  {item.value}
                </h2>
              </div>
            </div>
          ))}
        </div>

        <h5 className="fw-bold mb-3">
          Examination Activities
        </h5>

        <div className="row g-4">
          {dashboardItems.map((item) => (
            <div className="col-md-6" key={item.title}>
              <div className="card border-0 shadow-sm p-4 h-100">
                <h5 className="fw-bold">{item.title}</h5>

                <p className="text-secondary">
                  {item.description}
                </p>

                <button
                  className="btn btn-primary mt-auto align-self-center"
                  onClick={() => navigate(item.path)}
                >
                  {item.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
