import { useMemo } from 'react';
import { dividendOf, divisionMastery, divisionPool, divKey, makeDivisionChoices } from '../engine/division';
import { factKey, factsForTable } from '../engine/facts';
import { makeChoices, pickNext, pickNextBy, tableMastery, update, type Progress } from '../engine/leitner';
import { TRICKS } from '../engine/tricks';
import { Quiz, type QuizQuestion } from './Quiz';

export type Mode = 'mul' | 'div';

interface Props {
  table: number;
  mode: Mode;
  progress: Progress;
  setProgress: (fn: (p: Progress) => Progress) => void;
  onBack: () => void;
}

export function Practice({ table, mode, progress, setProgress, onBack }: Props) {
  const mulFacts = useMemo(() => factsForTable(table), [table]);
  const divFacts = useMemo(() => divisionPool(table), [table]);

  const make = (last: string | null): QuizQuestion => {
    if (mode === 'mul') {
      const fact = pickNext(mulFacts, progress, last);
      const [x, y] = Math.random() < 0.5 ? [fact.b, fact.a] : [fact.a, fact.b];
      const answer = fact.a * fact.b;
      return {
        key: factKey(fact.a, fact.b),
        prompt: <h1>{x} × {y} = ?</h1>,
        answer,
        choices: makeChoices(fact),
        reveal: `${x} × ${y} = ${answer}`,
        hint: `${TRICKS[table].emoji} ${TRICKS[table].title}: ${TRICKS[table].example}`,
      };
    }
    const f = pickNextBy(divFacts, progress, last, divKey);
    const dividend = dividendOf(f);
    return {
      key: divKey(f),
      prompt: <h1>{dividend} ÷ {f.divisor} = ?</h1>,
      answer: f.quotient,
      choices: makeDivisionChoices(f),
      reveal: `${dividend} ÷ ${f.divisor} = ${f.quotient}`,
      hint: `🔄 Think backwards: ${f.divisor} × ? = ${dividend}. It's ${f.divisor} × ${f.quotient} = ${dividend}.`,
    };
  };

  const m = mode === 'mul' ? tableMastery(table, progress) : divisionMastery(table, progress);

  return (
    <Quiz
      makeQuestion={make}
      onResult={(key, correct) => setProgress((p) => update(p, key, correct))}
      onBack={onBack}
      backLabel="Back to the world"
      doneNote={`${mode === 'mul' ? '×' : '÷'}${table} facts mastered: ${m.mastered}/${m.total}`}
    />
  );
}
