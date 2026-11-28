
import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';

function CreateExam() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const [exam, setExam] = useState({
    title: '',
    subject: '',
    duration: '',
    examDate: '',
    status: 'Draft',
  });

  const [questions, setQuestions] = useState([]);

  const [question, setQuestion] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    marks: 1,
  });

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const handleExamChange = (e) => {
    setExam({
      ...exam,
      [e.target.name]: e.target.value,
    });
  };

  const handleQuestionChange = (e) => {
    setQuestion({
      ...question,
      [e.target.name]: e.target.value,
    });
  };

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...question.options];
    updatedOptions[index] = value;

    setQuestion({
      ...question,
      options: updatedOptions,
    });
  };

  const addQuestion = () => {
    if (
      !question.text.trim() ||
      question.options.some((option) => !option.trim()) ||
      !question.correctAnswer
    ) {
      alert('Please complete the question and all four options.');
      return;
    }

    setQuestions([
      ...questions,
      {
        id: Date.now(),
        ...question,
        marks: Number(question.marks),
      },
    ]);

    setQuestion({
      text: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      marks: 1,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !exam.title.trim() ||
      !exam.subject.trim() ||
      !exam.duration ||
      !exam.examDate
    ) {
      alert('Please complete all exam details.');
      return;
    }

    if (questions.length === 0) {
      alert('Please add at least one question.');
      return;
    }

    const newExam = {
      id: Date.now(),
      ...exam,
      duration: Number(exam.duration),
      totalQuestions: questions.length,
      totalMarks: questions.reduce(
        (total, q) => total + q.marks,
        0
      ),
      questions,
    };

    const existingExams = JSON.parse(
      localStorage.getItem('exams') || '[]'
    );

    localStorage.setItem(
      'exams',
      JSON.stringify([...existingExams, newExam])
    );

    alert('Exam created successfully!');
    navigate('/manage-exams');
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
        <h2 className="fw-bold mb-4">Create Examination</h2>

        <form onSubmit={handleSubmit}>
          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-3">Exam Details</h5>

            <input
              className="form-control mb-3"
              name="title"
              placeholder="Exam Title"
              value={exam.title}
              onChange={handleExamChange}
              required
            />

            <input
              className="form-control mb-3"
              name="subject"
              placeholder="Subject"
              value={exam.subject}
              onChange={handleExamChange}
              required
            />

            <input
              className="form-control mb-3"
              type="number"
              name="duration"
              placeholder="Duration in minutes"
              min="1"
              value={exam.duration}
              onChange={handleExamChange}
              required
            />

            <label className="form-label">Exam Date</label>
            <input
              className="form-control mb-3"
              type="date"
              name="examDate"
              min={new Date().toISOString().split('T')[0]}
              value={exam.examDate}
              onChange={handleExamChange}
              required
            />

            <label className="form-label">Exam Status</label>
            <select
              className="form-select"
              name="status"
              value={exam.status}
              onChange={handleExamChange}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>

          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-3">Add Questions</h5>

            <label className="form-label">Question</label>
            <textarea
              className="form-control mb-3"
              name="text"
              rows="3"
              placeholder="Enter your question"
              value={question.text}
              onChange={handleQuestionChange}
            />

            {question.options.map((option, index) => (
              <div className="mb-3" key={index}>
                <label className="form-label">
                  Option {String.fromCharCode(65 + index)}
                </label>

                <input
                  className="form-control"
                  value={option}
                  placeholder={`Enter option ${String.fromCharCode(65 + index)}`}
                  onChange={(e) =>
                    handleOptionChange(index, e.target.value)
                  }
                />
              </div>
            ))}

            <label className="form-label">Correct Answer</label>
            <select
              className="form-select mb-3"
              name="correctAnswer"
              value={question.correctAnswer}
              onChange={handleQuestionChange}
            >
              <option value="">Select correct option</option>
              <option value="0">Option A</option>
              <option value="1">Option B</option>
              <option value="2">Option C</option>
              <option value="3">Option D</option>
            </select>

            <label className="form-label">Marks</label>
            <input
              className="form-control mb-3"
              type="number"
              name="marks"
              min="1"
              value={question.marks}
              onChange={handleQuestionChange}
            />

            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={addQuestion}
            >
              Add Question
            </button>

            <p className="text-secondary mt-3 mb-0">
              Questions added: {questions.length}
            </p>
          </div>

          {questions.length > 0 && (
            <div className="card border-0 shadow-sm p-4 mb-4">
              <h5 className="fw-bold">Question List</h5>

              {questions.map((q, index) => (
                <div className="border-bottom py-3" key={q.id}>
                  <strong>
                    {index + 1}. {q.text}
                  </strong>
                  <p className="text-secondary mb-0">
                    {q.marks} mark(s)
                  </p>
                </div>
              ))}
            </div>
          )}

          <button type="submit" className="btn btn-primary px-4">
            Create Exam
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateExam;
