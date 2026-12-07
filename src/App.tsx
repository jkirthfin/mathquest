import { useEffect, useState } from 'react';
import { TABLES, TEACHING_ORDER } from './engine/facts';
import { divisionMastery } from './engine/division';
import { tableMastery, type Progress } from './engine/leitner';
import { loadProgress, saveProgress } from './engine/storage';
import { Explorer } from './screens/Explorer';
import { Practice, type Mode } from './screens/Practice';

type Screen =
  | { name: 'home' }
  | { name: 'explore'; table: number }
  | { name: 'practice'; table: number; mode: Mode };

export function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [progress, setProgress] = useState<Progress>(loadProgress);

  useEffect(() => saveProgress(progress), [progress]);

  const home = () => setScreen({ name: 'home' });

  if (screen.name === 'explore') {
    return (
      <Explorer
        table={screen.table}
        onBack={home}
        onPractice={(mode) => setScreen({ name: 'practice', table: screen.table, mode })}
      />
    );
  }
  if (screen.name === 'practice') {
    return (
      <Practice
        table={screen.table}
        mode={screen.mode}
        progress={progress}
        setProgress={setProgress}
        onBack={() => setScreen({ name: 'explore', table: screen.table })}
      />
    );
  }

  const totalMastered = TABLES.reduce(
    (s, t) => s + tableMastery(t, progress).mastered + divisionMastery(t, progress).mastered,
    0,
  );

  return (
    <main className="screen">
      <h1>⭐ MathQuest</h1>
      <p className="sub">
        Pick a world. Learn the trick, then play. You've mastered <b>{totalMastered}</b> facts!
      </p>
      <div className="worlds">
        {TEACHING_ORDER.map((t) => {
          const m = tableMastery(t, progress);
          const d = divisionMastery(t, progress);
          return (
            <button key={t} className="world" onClick={() => setScreen({ name: 'explore', table: t })}>
              <span className="big">×{t}</span>
              <span className="bar">
                <span style={{ width: `${(m.mastered / m.total) * 100}%` }} />
              </span>
              <span className="small">
                × {m.mastered}/{m.total} ⭐ · ÷ {d.mastered}/{d.total} ⭐
              </span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
