
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (role === 'admin') {
      if (
        email === 'admin@exam.com' &&
        password === 'admin123'
      ) {
        localStorage.setItem(
          'currentUser',
          JSON.stringify({
            name: 'Administrator',
            email,
            role: 'admin',
          })
        );

        navigate('/admin-dashboard');
      } else {
        setError('Invalid administrator credentials.');
      }

      return;
    }

    const students = JSON.parse(
      localStorage.getItem('students') || '[]'
    );

    const student = students.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (student) {
      localStorage.setItem(
        'currentUser',
        JSON.stringify({
          id: student.id,
          name: student.name,
          email: student.email,
          branch: student.branch,
          role: 'student',
        })
      );

      navigate('/student-dashboard');
    } else {
      setError('Invalid student email or password.');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5 col-xl-4">
            <div className="card border-0 shadow-lg p-4">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">
                  Online Examination
                </h2>

                <p className="text-secondary">
                  Sign in to continue
                </p>
              </div>

              <div className="btn-group w-100 mb-4">
                <button
                  type="button"
                  className={`btn ${
                    role === 'student'
                      ? 'btn-primary'
                      : 'btn-outline-primary'
                  }`}
                  onClick={() => {
                    setRole('student');
                    setError('');
                  }}
                >
                  Student
                </button>

                <button
                  type="button"
                  className={`btn ${
                    role === 'admin'
                      ? 'btn-primary'
                      : 'btn-outline-primary'
                  }`}
                  onClick={() => {
                    setRole('admin');
                    setError('');
                  }}
                >
                  Admin
                </button>
              </div>

              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <div className="alert alert-danger py-2">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary w-100 mt-2"
                >
                  Login
                </button>
              </form>

              {role === 'student' && (
                <p className="text-center mt-4 mb-0">
                  Don't have an account?{' '}
                  <Link to="/register" className="fw-semibold">
                    Register
                  </Link>
                </p>
              )}

              {role === 'admin' && (
                <p className="text-center text-secondary mt-4 mb-0">
                  Administrator access only
                </p>
              )}
            </div>

            <p className="text-center text-secondary mt-3 small">
              Online Examination Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
