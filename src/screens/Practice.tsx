import { useMemo, useState } from 'react';
import { factKey, factsForTable, type Fact } from '../engine/facts';
import { makeChoices, pickNext, tableMastery, update, type Progress } from '../engine/leitner';
import { TRICKS } from '../engine/tricks';

interface Props {
  table: number;
  progress: Progress;
  setProgress: (fn: (p: Progress) => Progress) => void;
  onBack: () => void;
}

interface Question {
  fact: Fact;
  flip: boolean;
  choices: number[];
}

const ROUND = 10;

export function Practice({ table, progress, setProgress, onBack }: Props) {
  const facts = useMemo(() => factsForTable(table), [table]);
  const make = (last: string | null): Question => {
    const fact = pickNext(facts, progress, last);
    return { fact, flip: Math.random() < 0.5, choices: makeChoices(fact) };
  };

  const [q, setQ] = useState<Question>(() => make(null));
  const [picked, setPicked] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [rightFirstTry, setRightFirstTry] = useState(0);

  const key = factKey(q.fact.a, q.fact.b);
  const answer = q.fact.a * q.fact.b;
  const done = count >= ROUND;
  const m = tableMastery(table, progress);

  function choose(n: number) {
    if (picked !== null) return;
    setPicked(n);
    const correct = n === answer;
    if (correct) setRightFirstTry((r) => r + 1);
    setProgress((p) => update(p, key, correct));
  }

  function next() {
    setCount((c) => c + 1);
    setPicked(null);
    setQ(make(key));
  }

  if (done) {
    const stars = rightFirstTry >= 9 ? 3 : rightFirstTry >= 6 ? 2 : 1;
    return (
      <main className="screen center">
        <h1>{'⭐'.repeat(stars)}</h1>
        <h2>
          {rightFirstTry} out of {ROUND} right!
        </h2>
        <p className="sub">
          ×{table} facts mastered: {m.mastered}/{m.total}
        </p>
        <button
          className="cta"
          onClick={() => {
            setCount(0);
            setRightFirstTry(0);
            setPicked(null);
            setQ(make(null));
          }}
        >
          Play again
        </button>
        <button className="link" onClick={onBack}>
          Back to the trick
        </button>
      </main>
    );
  }

  const [x, y] = q.flip ? [q.fact.b, q.fact.a] : [q.fact.a, q.fact.b];
  const wasWrong = picked !== null && picked !== answer;

  return (
    <main className="screen center">
      <button className="link" onClick={onBack}>
        ← Trick
      </button>
      <div className="progress">
        {count + 1} / {ROUND}
      </div>
      <h1 className="question">
        {x} × {y} = ?
      </h1>
      <div className="choices">
        {q.choices.map((c) => (
          <button
            key={c}
            className={picked === null ? '' : c === answer ? 'right' : c === picked ? 'oops' : 'dim'}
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
                Good try! {x} × {y} = <b>{answer}</b>. It will come back soon.
              </p>
              <p className="hint">
                {TRICKS[table].emoji} {TRICKS[table].title}: {TRICKS[table].example}
              </p>
            </>
          ) : (
            <p>🎉 Yes! {answer}</p>
          )}
          <button className="cta" onClick={next}>
            Next
          </button>
        </div>
      )}
    </main>
  );
}
