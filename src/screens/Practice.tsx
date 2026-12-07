import { useMemo, useState } from 'react';
import { dividendOf, divisionMastery, divisionPool, divKey, makeDivisionChoices } from '../engine/division';
import { factKey, factsForTable } from '../engine/facts';
import { makeChoices, pickNext, pickNextBy, tableMastery, update, type Progress } from '../engine/leitner';
import { TRICKS } from '../engine/tricks';

export type Mode = 'mul' | 'div';

interface Props {
  table: number;
  mode: Mode;
  progress: Progress;
  setProgress: (fn: (p: Progress) => Progress) => void;
  onBack: () => void;
}

interface Question {
  key: string;
  sum: string; // "6 × 7" or "42 ÷ 7"
  answer: number;
  choices: number[];
  hint: string;
}

const ROUND = 10;

export function Practice({ table, mode, progress, setProgress, onBack }: Props) {
  const mulFacts = useMemo(() => factsForTable(table), [table]);
  const divFacts = useMemo(() => divisionPool(table), [table]);

  const make = (last: string | null): Question => {
    if (mode === 'mul') {
      const fact = pickNext(mulFacts, progress, last);
      const [x, y] = Math.random() < 0.5 ? [fact.b, fact.a] : [fact.a, fact.b];
      return {
        key: factKey(fact.a, fact.b),
        sum: `${x} × ${y}`,
        answer: fact.a * fact.b,
        choices: makeChoices(fact),
        hint: `${TRICKS[table].emoji} ${TRICKS[table].title}: ${TRICKS[table].example}`,
      };
    }
    const f = pickNextBy(divFacts, progress, last, divKey);
    const dividend = dividendOf(f);
    return {
      key: divKey(f),
      sum: `${dividend} ÷ ${f.divisor}`,
      answer: f.quotient,
      choices: makeDivisionChoices(f),
      hint: `🔄 Think backwards: ${f.divisor} × ? = ${dividend}. It's ${f.divisor} × ${f.quotient} = ${dividend}.`,
    };
  };

  const [q, setQ] = useState<Question>(() => make(null));
  const [picked, setPicked] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [rightFirstTry, setRightFirstTry] = useState(0);

  const done = count >= ROUND;
  const m = mode === 'mul' ? tableMastery(table, progress) : divisionMastery(table, progress);
  const symbol = mode === 'mul' ? '×' : '÷';

  function choose(n: number) {
    if (picked !== null) return;
    setPicked(n);
    const correct = n === q.answer;
    if (correct) setRightFirstTry((r) => r + 1);
    setProgress((p) => update(p, q.key, correct));
  }

  function next() {
    setCount((c) => c + 1);
    setPicked(null);
    setQ(make(q.key));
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
          {symbol}
          {table} facts mastered: {m.mastered}/{m.total}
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
          Back to the world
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
        {count + 1} / {ROUND}
      </div>
      <h1 className="question">{q.sum} = ?</h1>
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
                Good try! {q.sum} = <b>{q.answer}</b>. It will come back soon.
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
