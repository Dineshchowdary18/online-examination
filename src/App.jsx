
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import CreateExam from './pages/CreateExam.jsx';
import ManageExams from './pages/ManageExams.jsx';
import ManageStudents from './pages/ManageStudents.jsx';
import AvailableExams from './pages/AvailableExams.jsx';
import TakeExam from './pages/TakeExam.jsx';
import ExamHistory from './pages/ExamHistory.jsx';
import ExamResults from './pages/ExamResults.jsx';
import EditExam from './pages/EditExam.jsx';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/student-dashboard"
        element={<StudentDashboard />}
      />

      <Route
        path="/admin-dashboard"
        element={<AdminDashboard />}
      />
      <Route
  path="/create-exam"
  element={<CreateExam />}
/>
<Route
  path="/manage-exams"
  element={<ManageExams />}
/>
<Route
  path="/manage-students"
  element={<ManageStudents />}
/>
<Route
  path="/available-exams"
  element={<AvailableExams />}
/>
<Route
  path="/take-exam/:examId"
  element={<TakeExam />}
/>
<Route path="/exam-history" element={<ExamHistory />} />
<Route path="/exam-results" element={<ExamResults />} />
<Route path="/edit-exam/:examId" element={<EditExam />} />
<Route path="/edit-exam/:examId" element={<EditExam />} />
    </Routes>
  );
}

export default App;
