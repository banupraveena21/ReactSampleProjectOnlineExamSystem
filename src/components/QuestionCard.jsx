import { useEffect, useState } from 'react';

export default function QuestionCard({ question, onAnswer, initialAnswer }) {
  const [selected, setSelected] = useState(initialAnswer || '');
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    if (timer === 0) {
      clearInterval(interval);
      onAnswer(question.id, selected); // auto-submit if time ends
    }

    return () => clearInterval(interval);
  }, [timer]);

  useEffect(() => {
    setSelected(initialAnswer || '');
    setTimer(30); // reset timer when question changes
  }, [question.id]);

  const handleSelect = (opt) => {
    setSelected(opt);
    onAnswer(question.id, opt);
  };

  return (
    <div className="p-4 border rounded bg-white dark:bg-gray-800 dark:text-white">
      <h2 className="text-lg font-bold mb-2">{question.question}</h2>
      <p className="text-sm text-gray-500 mb-2">Time left: {timer}s</p>
      <ul className="space-y-2">
        {question.options.map((opt, i) => (
          <li key={i}>
            <button
              onClick={() => handleSelect(opt)}
              className={`p-2 w-full text-left rounded border 
              ${selected === opt ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
            >
              {opt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
