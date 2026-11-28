
import { Navigate, useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const students = JSON.parse(
    localStorage.getItem('students') || '[]'
  );

  const exams = JSON.parse(
    localStorage.getItem('exams') || '[]'
  );

  const results = JSON.parse(
    localStorage.getItem('results') || '[]'
  );

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const publishedExams = exams.filter(
    (exam) => exam.status === 'Published'
  );

  const draftExams = exams.filter(
    (exam) => exam.status === 'Draft'
  );

  const passedResults = results.filter((result) => {
    const percentage =
      result.totalMarks > 0
        ? (result.score / result.totalMarks) * 100
        : 0;

    return percentage >= 40;
  });

  const failedResults = results.length - passedResults.length;

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const statistics = [
    {
      title: 'Total Students',
      value: students.length,
      color: 'primary',
    },
    {
      title: 'Total Examinations',
      value: exams.length,
      color: 'info',
    },
    {
      title: 'Published Exams',
      value: publishedExams.length,
      color: 'success',
    },
    {
      title: 'Draft Exams',
      value: draftExams.length,
      color: 'secondary',
    },
    {
      title: 'Total Attempts',
      value: results.length,
      color: 'warning',
    },
    {
      title: 'Passed Attempts',
      value: passedResults.length,
      color: 'success',
    },
    {
      title: 'Failed Attempts',
      value: failedResults,
      color: 'danger',
    },
  ];

  const managementItems = [
    {
      title: 'Create Examination',
      description: 'Create exams and add MCQ questions.',
      button: 'Create Exam',
      path: '/create-exam',
    },
    {
      title: 'Manage Examinations',
      description: 'Edit, view and delete existing exams.',
      button: 'Manage Exams',
      path: '/manage-exams',
    },
    {
      title: 'Manage Students',
      description: 'View registered student information.',
      button: 'View Students',
      path: '/manage-students',
    },
    {
      title: 'Examination Results',
      description: 'Review student scores and performance.',
      button: 'View Results',
      path: '/exam-results',
    },
  ];

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          Online Examination - Admin
        </span>

        <button
          className="btn btn-light"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      <div className="container py-5">
        <div className="mb-4">
          <h2 className="fw-bold">
            Welcome, Administrator
          </h2>

          <p className="text-secondary">
            Monitor and manage your examination system.
          </p>
        </div>

        <h5 className="fw-bold mb-3">
          Dashboard Statistics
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
          Examination Management
        </h5>

        <div className="row g-4">
          {managementItems.map((item) => (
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

export default AdminDashboard;
