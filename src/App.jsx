import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useAuth } from './context/AuthContext'
import LoginForm from './components/LoginForm'
import RoleSwitcher from './components/RoleSwitcher'
import QuestionCard from './components/QuestionCard'
import questions from './data/questions.json';

function App() {
  const { user } = useAuth();
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(null);

 const correctAnswers = {
  1: "Paris",
  2: "4",
  3: "Mars",
  4: "Pacific Ocean",
  5: "William Shakespeare",
  6: "Carbon Dioxide",
  7: "8",
  8: "Africa",
  9: "Water",
  10: "Neil Armstrong"
};

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      let count = 0;
      for (let id in correctAnswers) {
        if (answers[id] === correctAnswers[id]) count++;
      }
      setScore(count);
    }
  };

  // Auto-save progress every 30 seconds
  useEffect(() => {
    const saveInterval = setInterval(() => {
      localStorage.setItem('exam-progress', JSON.stringify(answers));
      console.log('Progress auto-saved');
    }, 30000);

    return () => clearInterval(saveInterval);
  }, [answers]);

  if (!user) return <LoginForm />;

  if (user.role === 'teacher') {
    return (
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-black text-black dark:text-white">
        <RoleSwitcher />
        <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>
        <p>Feature: View student submissions, manage questions (not implemented).</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-100 dark:bg-black text-black dark:text-white">
      <RoleSwitcher />
      {score === null ? (
        <>
          <QuestionCard
            question={questions[current]}
            onAnswer={handleAnswer}
            initialAnswer={answers[questions[current].id]}
          />
          <button
            onClick={nextQuestion}
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          >
            {current === questions.length - 1 ? 'Submit' : 'Next'}
          </button>
        </>
      ) : (
        <div>
          <h2 className="text-2xl font-bold">Exam Completed</h2>
          <p className="mt-2">Score: {score} / {questions.length}</p>
        </div>
      )}
    </div>
  );
}

export default App;
