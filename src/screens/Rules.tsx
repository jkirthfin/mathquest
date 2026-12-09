import { RULE_DIVISORS, RULES } from '../engine/divisibility';
import { SHORTCUTS } from '../engine/shortcuts';

interface Props {
  onBack: () => void;
  onQuiz: () => void;
}

export function Rules({ onBack, onQuiz }: Props) {
  return (
    <main className="screen">
      <button className="link" onClick={onBack}>
        ← Short division
      </button>
      <h1>🔎 Can it divide?</h1>
      <p className="sub">Check the number's digits and you know the answer before you divide.</p>

      {RULE_DIVISORS.map((d) => {
        const r = RULES[d];
        return (
          <section className="card" key={d}>
            <h2>
              {r.emoji} ÷{d}: {r.title}
            </h2>
            <p>{r.text}</p>
            <p className="example">{r.example}</p>
          </section>
        );
      })}

      <h2>Quick shortcuts</h2>
      {SHORTCUTS.map((s) => (
        <section className="card" key={s.d}>
          <h2>
            ÷{s.d}: {s.title}
          </h2>
          <p>{s.text}</p>
          <p className="example">{s.example}</p>
        </section>
      ))}

      <button className="cta" onClick={onQuiz}>
        Quiz me! 🎮
      </button>
    </main>
  );
}
