import { useState } from 'react';
import {
  BUS_DIVISORS,
  busStopHint,
  busStopSteps,
  describeStep,
  makeBusStopProblem,
  makeQuotientChoices,
  type BusStopProblem,
} from '../engine/busstop';
import { isMastered, pickNextBy, update, type Progress } from '../engine/leitner';
import { Quiz, type QuizQuestion } from './Quiz';

interface WalkProps {
  onBack: () => void;
  onPractice: () => void;
}

/** Step -1 is the setup; steps 0..n-1 work one digit each. */
export function BusStop({ onBack, onPractice }: WalkProps) {
  const [problem, setProblem] = useState<BusStopProblem>(() => makeBusStopProblem(3));
  const [step, setStep] = useState(-1);

  const { dividend, divisor, quotient } = problem;
  const steps = busStopSteps(dividend, divisor);
  const last = steps.length - 1;
  const done = step === last;

  function reset(p: BusStopProblem) {
    setProblem(p);
    setStep(-1);
  }

  const message =
    step < 0
      ? `We want ${dividend} ÷ ${divisor}. Write ${dividend} under the bus stop and ${divisor} outside. Then work from the left, one digit at a time.`
      : describeStep(steps[step], divisor, step === last);

  return (
    <main className="screen">
      <button className="link" onClick={onBack}>
        ← Short division
      </button>
      <h1>🚌 The bus stop method</h1>
      <p className="sub">Pick a divisor, then tap Next to follow each step.</p>

      <div className="chips" role="group" aria-label="Divisor">
        {BUS_DIVISORS.map((d) => (
          <button key={d} className={d === divisor ? 'chip on' : 'chip'} onClick={() => reset(makeBusStopProblem(d))}>
            ÷{d}
          </button>
        ))}
      </div>

      <section className="card">
        <div className="bus" style={{ gridTemplateColumns: `auto repeat(${steps.length}, 2.4rem)` }} aria-label={`${dividend} divided by ${divisor}`}>
          <span />
          {steps.map((s) => (
            <span key={`q${s.index}`} className={`cell q ${s.q === 0 ? 'faint' : ''}`}>
              {s.index <= step ? s.q : ''}
            </span>
          ))}
          <span />
          {steps.map((s) => {
            const prev = steps[s.index - 1];
            return (
              <span key={`c${s.index}`} className="cell carry">
                {prev && s.index - 1 <= step && prev.r > 0 ? prev.r : ''}
              </span>
            );
          })}
          <span className="cell divisor">{divisor}</span>
          {steps.map((s) => (
            <span key={`d${s.index}`} className={`cell dg ${s.index === step ? 'now' : ''}`}>
              {s.digit}
            </span>
          ))}
        </div>

        <p className="stepmsg" aria-live="polite">
          {message}
        </p>
        {done && (
          <p className="example">
            So {dividend} ÷ {divisor} = <b>{quotient}</b> ✅
          </p>
        )}

        <div className="row">
          <button disabled={step < 0} onClick={() => setStep(step - 1)}>
            ← Back
          </button>
          <button disabled={done} onClick={() => setStep(step + 1)}>
            {step < 0 ? 'Start' : 'Next step →'}
          </button>
          <button onClick={() => reset(makeBusStopProblem(divisor))}>New example</button>
        </div>
      </section>

      <button className="cta" onClick={onPractice}>
        Try it yourself! 🎮
      </button>
    </main>
  );
}

interface QuizProps {
  progress: Progress;
  setProgress: (fn: (p: Progress) => Progress) => void;
  onBack: () => void;
}

const busKey = (d: number) => `b:${d}`;

export function BusStopQuiz({ progress, setProgress, onBack }: QuizProps) {
  const make = (last: string | null): QuizQuestion => {
    const d = pickNextBy([...BUS_DIVISORS], progress, last, busKey);
    const p = makeBusStopProblem(d);
    return {
      key: busKey(d),
      prompt: (
        <>
          <h1>
            {p.dividend} ÷ {d} = ?
          </h1>
          <p className="tip">Use the bus stop method on paper.</p>
        </>
      ),
      answer: p.quotient,
      choices: makeQuotientChoices(p.quotient),
      reveal: `${p.dividend} ÷ ${d} = ${p.quotient}`,
      hint: `🚌 ${busStopHint(p.dividend, d)}`,
    };
  };

  const mastered = BUS_DIVISORS.filter((d) => isMastered(progress, busKey(d))).length;

  return (
    <Quiz
      makeQuestion={make}
      onResult={(key, correct) => setProgress((p) => update(p, key, correct))}
      onBack={onBack}
      backLabel="Back to the walkthrough"
      doneNote={`Bus stop divisors mastered: ${mastered}/${BUS_DIVISORS.length}`}
    />
  );
}
