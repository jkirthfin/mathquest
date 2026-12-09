import { useState, type ReactNode } from 'react';

export interface QuizQuestion {
  /** progress key this answer is recorded against */
  key: string;
  prompt: ReactNode;
  answer: string | number;
  choices: (string | number)[];
  /** the full sentence shown after a miss, such as "6 × 7 = 42" */
  reveal: string;
  hint: ReactNode;
}

interface Props {
  makeQuestion: (lastKey: string | null) => QuizQuestion;
  onResult: (key: string, correct: boolean) => void;
  onBack: () => void;
  backLabel: string;
  /** shown on the finished screen, computed with the latest progress */
  doneNote: ReactNode;
  rounds?: number;
}

/** One round of multiple-choice questions: no timer, no red screens, a hint after a miss. */
export function Quiz({ makeQuestion, onResult, onBack, backLabel, doneNote, rounds = 10 }: Props) {
  const [q, setQ] = useState<QuizQuestion>(() => makeQuestion(null));
  const [picked, setPicked] = useState<string | number | null>(null);
  const [count, setCount] = useState(0);
  const [rightFirstTry, setRightFirstTry] = useState(0);

  function choose(c: string | number) {
    if (picked !== null) return;
    setPicked(c);
    const correct = c === q.answer;
    if (correct) setRightFirstTry((r) => r + 1);
    onResult(q.key, correct);
  }

  function next() {
    setCount((c) => c + 1);
    setPicked(null);
    setQ(makeQuestion(q.key));
  }

  if (count >= rounds) {
    const stars = rightFirstTry >= rounds * 0.9 ? 3 : rightFirstTry >= rounds * 0.6 ? 2 : 1;
    return (
      <main className="screen center">
        <h1>{'⭐'.repeat(stars)}</h1>
        <h2>
          {rightFirstTry} out of {rounds} right!
        </h2>
        <p className="sub">{doneNote}</p>
        <button
          className="cta"
          onClick={() => {
            setCount(0);
            setRightFirstTry(0);
            setPicked(null);
            setQ(makeQuestion(null));
          }}
        >
          Play again
        </button>
        <button className="link" onClick={onBack}>
          {backLabel}
        </button>
      </main>
    );
  }

  const wasWrong = picked !== null && picked !== q.answer;

  return (
    <main className="screen center">
      <button className="link" onClick={onBack}>
        ← Back
      </button>
      <div className="progress">
        {count + 1} / {rounds}
      </div>
      <div className="question">{q.prompt}</div>
      <div className="choices">
        {q.choices.map((c) => (
          <button
            key={c}
            className={picked === null ? '' : c === q.answer ? 'right' : c === picked ? 'oops' : 'dim'}
            onClick={() => choose(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="feedback">
          {wasWrong ? (
            <>
              <p>
                Good try! <b>{q.reveal}</b>. It will come back soon.
              </p>
              <p className="hint">{q.hint}</p>
            </>
          ) : (
            <p>🎉 Yes! {q.answer}</p>
          )}
          <button className="cta" onClick={next}>
            Next
          </button>
        </div>
      )}
    </main>
  );
}
