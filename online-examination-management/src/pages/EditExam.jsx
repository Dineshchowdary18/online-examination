
import { useState } from 'react';
import {
  Navigate,
  useNavigate,
  useParams,
} from 'react-router-dom';

function EditExam() {
  const { examId } = useParams();
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  const exams = JSON.parse(
    localStorage.getItem('exams') || '[]'
  );

  const existingExam = exams.find(
    (exam) => String(exam.id) === examId
  );

  const [exam, setExam] = useState(() => {
    if (!existingExam) return null;

    return {
      ...existingExam,
      questions: existingExam.questions || [],
    };
  });

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  if (!existingExam || !exam) {
    return <Navigate to="/manage-exams" replace />;
  }

  const handleChange = (e) => {
    setExam({
      ...exam,
      [e.target.name]: e.target.value,
    });
  };

  const handleQuestionChange = (index, field, value) => {
    const updatedQuestions = [...exam.questions];

    updatedQuestions[index] = {
      ...updatedQuestions[index],
      [field]: value,
    };

    setExam({
      ...exam,
      questions: updatedQuestions,
    });
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    const updatedQuestions = [...exam.questions];

    const updatedOptions = [
      ...updatedQuestions[questionIndex].options,
    ];

    updatedOptions[optionIndex] = value;

    updatedQuestions[questionIndex] = {
      ...updatedQuestions[questionIndex],
      options: updatedOptions,
    };

    setExam({
      ...exam,
      questions: updatedQuestions,
    });
  };

  const handleDeleteQuestion = (index) => {
    if (!window.confirm('Delete this question?')) return;

    const updatedQuestions = exam.questions.filter(
      (_, questionIndex) => questionIndex !== index
    );

    setExam({
      ...exam,
      questions: updatedQuestions,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !exam.title.trim() ||
      !exam.subject.trim() ||
      !exam.duration ||
      !exam.examDate ||
      exam.questions.length === 0
    ) {
      alert('Complete all exam details and keep at least one question.');
      return;
    }

    const invalidQuestion = exam.questions.some(
      (question) =>
        !question.text.trim() ||
        question.options.length !== 4 ||
        question.options.some((option) => !option.trim()) ||
        question.correctAnswer === '' ||
        !Number.isInteger(Number(question.marks)) ||
        Number(question.marks) < 1
    );

    if (invalidQuestion) {
      alert('Please check all questions, options, answers and marks.');
      return;
    }

    const updatedExam = {
      ...exam,
      duration: Number(exam.duration),
      totalQuestions: exam.questions.length,
      totalMarks: exam.questions.reduce(
        (total, question) => total + Number(question.marks),
        0
      ),
      questions: exam.questions.map((question) => ({
        ...question,
        marks: Number(question.marks),
      })),
    };

    const updatedExams = exams.map((item) =>
      item.id === updatedExam.id ? updatedExam : item
    );

    localStorage.setItem('exams', JSON.stringify(updatedExams));

    alert('Examination updated successfully!');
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
          onClick={() => navigate('/manage-exams')}
        >
          Back
        </button>
      </nav>

      <div className="container py-5">
        <h2 className="fw-bold mb-4">Edit Examination</h2>

        <form onSubmit={handleSubmit}>
          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-3">Exam Details</h5>

            <label className="form-label">Exam Title</label>
            <input
              className="form-control mb-3"
              name="title"
              value={exam.title}
              onChange={handleChange}
              required
            />

            <label className="form-label">Subject</label>
            <input
              className="form-control mb-3"
              name="subject"
              value={exam.subject}
              onChange={handleChange}
              required
            />

            <label className="form-label">Duration (minutes)</label>
            <input
              className="form-control mb-3"
              type="number"
              min="1"
              name="duration"
              value={exam.duration}
              onChange={handleChange}
              required
            />

            <label className="form-label">Exam Date</label>
            <input
              className="form-control mb-3"
              type="date"
              name="examDate"
              value={exam.examDate}
              onChange={handleChange}
              required
            />

            <label className="form-label">Status</label>
            <select
              className="form-select"
              name="status"
              value={exam.status}
              onChange={handleChange}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>

          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-3">Edit Questions</h5>

            {exam.questions.map((question, index) => (
              <div className="border rounded p-3 mb-4" key={question.id}>
                <div className="d-flex justify-content-between mb-3">
                  <h6 className="fw-bold">
                    Question {index + 1}
                  </h6>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteQuestion(index)}
                  >
                    Delete Question
                  </button>
                </div>

                <label className="form-label">Question</label>
                <textarea
                  className="form-control mb-3"
                  rows="2"
                  value={question.text}
                  onChange={(e) =>
                    handleQuestionChange(index, 'text', e.target.value)
                  }
                  required
                />

                {question.options.map((option, optionIndex) => (
                  <div className="mb-3" key={optionIndex}>
                    <label className="form-label">
                      Option {String.fromCharCode(65 + optionIndex)}
                    </label>

                    <input
                      className="form-control"
                      value={option}
                      onChange={(e) =>
                        handleOptionChange(
                          index,
                          optionIndex,
                          e.target.value
                        )
                      }
                      required
                    />
                  </div>
                ))}

                <label className="form-label">Correct Answer</label>
                <select
                  className="form-select mb-3"
                  value={question.correctAnswer}
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      'correctAnswer',
                      e.target.value
                    )
                  }
                >
                  <option value="">Select correct option</option>
                  <option value="0">Option A</option>
                  <option value="1">Option B</option>
                  <option value="2">Option C</option>
                  <option value="3">Option D</option>
                </select>

                <label className="form-label">Marks</label>
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  value={question.marks}
                  onChange={(e) =>
                    handleQuestionChange(index, 'marks', e.target.value)
                  }
                  required
                />
              </div>
            ))}

            <p className="text-secondary mb-0">
              Total Questions: {exam.questions.length}
            </p>
          </div>

          <button type="submit" className="btn btn-success px-4">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditExam;
