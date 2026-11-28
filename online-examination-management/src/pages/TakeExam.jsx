
import { useCallback, useEffect, useState } from 'react';
import {
  Navigate,
  useNavigate,
  useParams,
} from 'react-router-dom';

function TakeExam() {
  const { examId } = useParams();
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const exams = JSON.parse(
    localStorage.getItem('exams') || '[]'
  );

  const exam = exams.find(
    (item) => String(item.id) === examId
  );

  const [results, setResults] = useState(() =>
    JSON.parse(localStorage.getItem('results') || '[]')
  );

  const attemptKey = currentUser
    ? `examAttempt_${examId}_${encodeURIComponent(currentUser.email)}`
    : null;

  const alreadyAttemptedResult = results.find(
    (item) =>
      String(item.examId) === examId &&
      item.studentEmail?.toLowerCase() ===
        currentUser?.email?.toLowerCase()
  );

  const [answers, setAnswers] = useState({});
  const [attempt, setAttempt] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // Load an existing attempt or create a new one.
  useEffect(() => {
    if (!exam || !currentUser || alreadyAttemptedResult) {
      return;
    }

    let savedAttempt = JSON.parse(
      localStorage.getItem(attemptKey) || 'null'
    );

    if (!savedAttempt) {
      savedAttempt = {
        startedAt: Date.now(),
        endTime: Date.now() + Number(exam.duration) * 60 * 1000,
        answers: {},
      };

      localStorage.setItem(
        attemptKey,
        JSON.stringify(savedAttempt)
      );
    }

    setAttempt(savedAttempt);
    setAnswers(savedAttempt.answers || {});

    setSecondsLeft(
      Math.max(0, Math.ceil((savedAttempt.endTime - Date.now()) / 1000))
    );
  }, [
    examId,
    currentUser?.email,
    exam?.duration,
    alreadyAttemptedResult,
  ]);

  // Keep the timer running even if the page is refreshed.
  useEffect(() => {
    if (!attempt || submitted) return;

    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((attempt.endTime - Date.now()) / 1000)
      );

      setSecondsLeft(remaining);
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [attempt, submitted]);

  // Submit the exam only once.
  const submitExam = useCallback(() => {
    if (submitted || !exam || !currentUser) return;

    const existingResults = JSON.parse(
      localStorage.getItem('results') || '[]'
    );

    const previousSubmission = existingResults.find(
      (item) =>
        String(item.examId) === examId &&
        item.studentEmail?.toLowerCase() ===
          currentUser.email.toLowerCase()
    );

    // Stop if this student has already submitted this exam.
    if (previousSubmission) {
      setResult(previousSubmission);
      setResults(existingResults);
      setSubmitted(true);
      return;
    }

    let score = 0;

    (exam.questions || []).forEach((question, index) => {
      if (
        String(answers[index]) ===
        String(question.correctAnswer)
      ) {
        score += Number(question.marks);
      }
    });

    const examResult = {
      id: Date.now(),
      examId: exam.id,
      examTitle: exam.title,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      answers,
      score,
      totalMarks: exam.totalMarks,
      submittedAt: new Date().toLocaleString(),
    };

    const updatedResults = [...existingResults, examResult];

    localStorage.setItem(
      'results',
      JSON.stringify(updatedResults)
    );

    // Remove the active attempt after successful submission.
    localStorage.removeItem(attemptKey);

    setResults(updatedResults);
    setResult(examResult);
    setSubmitted(true);
  }, [
    submitted,
    exam,
    currentUser,
    examId,
    answers,
    attemptKey,
  ]);

  // Automatically submit when the timer reaches zero.
  useEffect(() => {
    if (attempt && secondsLeft <= 0 && !submitted) {
      submitExam();
    }
  }, [secondsLeft, attempt, submitted, submitExam]);

  if (!currentUser || currentUser.role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  if (!exam || exam.status !== 'Published') {
    return <Navigate to="/available-exams" replace />;
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionIndex, optionIndex) => {
    const updatedAnswers = {
      ...answers,
      [questionIndex]: optionIndex,
    };

    setAnswers(updatedAnswers);

    // Save answers immediately so they survive a page refresh.
    if (attemptKey && attempt) {
      const updatedAttempt = {
        ...attempt,
        answers: updatedAnswers,
      };

      localStorage.setItem(
        attemptKey,
        JSON.stringify(updatedAttempt)
      );
    }
  };

  // Show the previous result if this exam was already attempted.
  if (alreadyAttemptedResult && !submitted) {
    return (
      <div className="min-vh-100 bg-light">
        <div className="container py-5">
          <div className="card border-0 shadow-sm p-5 text-center">
            <h2 className="fw-bold text-warning">
              Exam Already Attempted
            </h2>

            <p className="text-secondary mt-3">
              You have already submitted this examination.
              A student can attempt an exam only once.
            </p>

            <h4 className="my-3">
              Your Score: {alreadyAttemptedResult.score} /{' '}
              {alreadyAttemptedResult.totalMarks}
            </h4>

            <button
              className="btn btn-primary"
              onClick={() => navigate('/exam-history')}
            >
              View Exam History
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (submitted && result) {
    return (
      <div className="min-vh-100 bg-light">
        <div className="container py-5">
          <div className="card border-0 shadow-sm p-5 text-center">
            <h2 className="fw-bold text-success">
              Examination Submitted!
            </h2>

            <h3 className="my-4">
              Your Score: {result.score} / {result.totalMarks}
            </h3>

            <p className="text-secondary">
              Exam: {result.examTitle}
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate('/student-dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="container py-5 text-center">
        <p>Preparing your examination...</p>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          {exam.title}
        </span>

        <span className="badge bg-warning text-dark fs-6">
          Time Left: {formatTime(secondsLeft)}
        </span>
      </nav>

      <div className="container py-5">
        <div className="card border-0 shadow-sm p-4 mb-4">
          <h4 className="fw-bold">{exam.title}</h4>

          <p className="text-secondary mb-0">
            Subject: {exam.subject} | Questions:{' '}
            {exam.questions.length}
          </p>
        </div>

        {exam.questions.map((question, index) => (
          <div
            className="card border-0 shadow-sm p-4 mb-4"
            key={question.id}
          >
            <h5 className="fw-bold mb-3">
              Question {index + 1}. {question.text}
            </h5>

            <p className="text-secondary">
              Marks: {question.marks}
            </p>

            {question.options.map((option, optionIndex) => (
              <label
                className="border rounded p-3 mb-2"
                key={optionIndex}
                style={{ cursor: 'pointer' }}
              >
                <input
                  type="radio"
                  className="form-check-input me-2"
                  name={`question-${index}`}
                  checked={answers[index] === optionIndex}
                  onChange={() =>
                    handleAnswerChange(index, optionIndex)
                  }
                />

                {String.fromCharCode(65 + optionIndex)}. {option}
              </label>
            ))}
          </div>
        ))}

        <div className="card border-0 shadow-sm p-4">
          <p className="mb-3">
            Answered: {Object.keys(answers).length} /{' '}
            {exam.questions.length}
          </p>

          <button
            className="btn btn-success btn-lg"
            onClick={() => {
              if (window.confirm('Are you sure you want to submit?')) {
                submitExam();
              }
            }}
          >
            Submit Examination
          </button>
        </div>
      </div>
    </div>
  );
}

export default TakeExam;
