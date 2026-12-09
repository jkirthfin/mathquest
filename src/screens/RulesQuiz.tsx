import { explain, makeDivisibilityQuestion, RULE_DIVISORS, RULES } from '../engine/divisibility';
import { isMastered, pickNextBy, update, type Progress } from '../engine/leitner';
import { Quiz, type QuizQuestion } from './Quiz';

interface Props {
  progress: Progress;
  setProgress: (fn: (p: Progress) => Progress) => void;
  onBack: () => void;
}

const ruleKey = (d: number) => `v:${d}`;

export function RulesQuiz({ progress, setProgress, onBack }: Props) {
  const make = (last: string | null): QuizQuestion => {
    const d = pickNextBy([...RULE_DIVISORS], progress, last, ruleKey);
    const q = makeDivisibilityQuestion(d);
    return {
      key: ruleKey(d),
      prompt: (
        <>
          <h1>
            Does {d} go into {q.n} exactly?
          </h1>
          <p className="tip">Use the rule, don't divide!</p>
        </>
      ),
      answer: q.answer ? 'Yes' : 'No',
      choices: ['Yes', 'No'],
      reveal: `${q.n} ${q.answer ? 'does' : 'does not'} divide by ${d}`,
      hint: `${RULES[d].emoji} ${RULES[d].title}. ${explain(q.n, d)}`,
    };
  };

  const mastered = RULE_DIVISORS.filter((d) => isMastered(progress, ruleKey(d))).length;

  return (
    <Quiz
      makeQuestion={make}
      onResult={(key, correct) => setProgress((p) => update(p, key, correct))}
      onBack={onBack}
      backLabel="Back to the rules"
      doneNote={`Rules mastered: ${mastered}/${RULE_DIVISORS.length}`}
    />
  );
}
