import { useEffect, useState } from 'react';
import { divisionMastery } from './engine/division';
import { TABLES, TEACHING_ORDER } from './engine/facts';
import { tableMastery, type Progress } from './engine/leitner';
import { loadProgress, saveProgress } from './engine/storage';
import { BusStop, BusStopQuiz } from './screens/BusStop';
import { Explorer } from './screens/Explorer';
import { Practice, type Mode } from './screens/Practice';
import { Rules } from './screens/Rules';
import { RulesQuiz } from './screens/RulesQuiz';
import { ShortDivision } from './screens/ShortDivision';

type Screen =
  | { name: 'home' }
  | { name: 'explore'; table: number }
  | { name: 'practice'; table: number; mode: Mode }
  | { name: 'shortdiv' }
  | { name: 'rules' }
  | { name: 'rulesQuiz' }
  | { name: 'busStop' }
  | { name: 'busQuiz' };

export function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [progress, setProgress] = useState<Progress>(loadProgress);

  useEffect(() => saveProgress(progress), [progress]);

  const home = () => setScreen({ name: 'home' });
  const hub = () => setScreen({ name: 'shortdiv' });

  switch (screen.name) {
    case 'explore':
      return (
        <Explorer
          table={screen.table}
          onBack={home}
          onPractice={(mode) => setScreen({ name: 'practice', table: screen.table, mode })}
        />
      );
    case 'practice':
      return (
        <Practice
          table={screen.table}
          mode={screen.mode}
          progress={progress}
          setProgress={setProgress}
          onBack={() => setScreen({ name: 'explore', table: screen.table })}
        />
      );
    case 'shortdiv':
      return (
        <ShortDivision
          progress={progress}
          onBack={home}
          onRules={() => setScreen({ name: 'rules' })}
          onBusStop={() => setScreen({ name: 'busStop' })}
        />
      );
    case 'rules':
      return <Rules onBack={hub} onQuiz={() => setScreen({ name: 'rulesQuiz' })} />;
    case 'rulesQuiz':
      return (
        <RulesQuiz progress={progress} setProgress={setProgress} onBack={() => setScreen({ name: 'rules' })} />
      );
    case 'busStop':
      return <BusStop onBack={hub} onPractice={() => setScreen({ name: 'busQuiz' })} />;
    case 'busQuiz':
      return (
        <BusStopQuiz progress={progress} setProgress={setProgress} onBack={() => setScreen({ name: 'busStop' })} />
      );
    case 'home':
      break;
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
      <button className="cta homelink" onClick={hub}>
        ✂️ Short division tricks
      </button>
    </main>
  );
}
