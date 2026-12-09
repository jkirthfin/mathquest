import { BUS_DIVISORS } from '../engine/busstop';
import { RULE_DIVISORS } from '../engine/divisibility';
import { isMastered, type Progress } from '../engine/leitner';

interface Props {
  progress: Progress;
  onBack: () => void;
  onRules: () => void;
  onBusStop: () => void;
}

export function ShortDivision({ progress, onBack, onRules, onBusStop }: Props) {
  const rules = RULE_DIVISORS.filter((d) => isMastered(progress, `v:${d}`)).length;
  const bus = BUS_DIVISORS.filter((d) => isMastered(progress, `b:${d}`)).length;

  return (
    <main className="screen">
      <button className="link" onClick={onBack}>
        ← Worlds
      </button>
      <h1>✂️ Short division</h1>
      <p className="sub">Tricks to divide big numbers without a calculator.</p>
      <div className="hubcards">
        <button className="card hubcard" onClick={onRules}>
          <span className="big">🔎 Can it divide?</span>
          <span>Spot at a glance whether a number divides by 2, 3, 4, 5, 6, 9 or 10, plus quick halving shortcuts.</span>
          <span className="small">
            {rules}/{RULE_DIVISORS.length} rules mastered ⭐
          </span>
        </button>
        <button className="card hubcard" onClick={onBusStop}>
          <span className="big">🚌 The bus stop method</span>
          <span>Divide big numbers one digit at a time. Watch it step by step, then try it yourself.</span>
          <span className="small">
            {bus}/{BUS_DIVISORS.length} divisors mastered ⭐
          </span>
        </button>
      </div>
    </main>
  );
}
