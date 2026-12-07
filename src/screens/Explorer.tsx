import { useState } from 'react';
import { factFamily } from '../engine/division';
import { MAX_MULTIPLIER } from '../engine/facts';
import { TRICKS } from '../engine/tricks';
import type { Mode } from './Practice';

const COLORS = ['#6c5ce7', '#00b894', '#fd79a8', '#fdcb6e'];

interface Props {
  table: number;
  onBack: () => void;
  onPractice: (mode: Mode) => void;
}

export function Explorer({ table, onBack, onPractice }: Props) {
  const [groups, setGroups] = useState(1);
  const trick = TRICKS[table];
  const skip = Array.from({ length: groups }, (_, i) => table * (i + 1));

  return (
    <main className="screen">
      <button className="link" onClick={onBack}>
        ← Worlds
      </button>
      <h1>The ×{table} world</h1>

      <section className="card">
        <h2>
          {groups} × {table} = <span className="answer">{groups * table}</span>
        </h2>
        <p className="sub">
          {groups} group{groups > 1 ? 's' : ''} of {table}
        </p>
        <div className="dots" aria-label={`${groups} groups of ${table}`}>
          {Array.from({ length: groups }, (_, g) => (
            <div className="dotrow" key={g}>
              {Array.from({ length: table }, (_, d) => (
                <i key={d} style={{ background: COLORS[g % COLORS.length] }} />
              ))}
            </div>
          ))}
        </div>
        <p className="skip">{skip.join(' · ')}</p>
        <div className="row">
          <button disabled={groups <= 1} onClick={() => setGroups(groups - 1)}>
            − group
          </button>
          <button disabled={groups >= MAX_MULTIPLIER} onClick={() => setGroups(groups + 1)}>
            + group
          </button>
        </div>
      </section>

      <section className="card trick">
        <h2>
          {trick.emoji} Trick: {trick.title}
        </h2>
        <ul>
          {trick.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="example">{trick.example}</p>
      </section>

      <section className="card family">
        <h2>👪 Fact family</h2>
        <p className="sub">
          {groups}, {table} and {groups * table} always go together. Learn one, and you know all of these:
        </p>
        <div className="triangle" aria-hidden="true">
          <span className="top">{groups * table}</span>
          <span className="left">{groups}</span>
          <span className="right">{table}</span>
        </div>
        <ul className="famlist">
          {factFamily(groups, table).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="example">
          ➗ Division is multiplication backwards. To work out {groups * table} ÷ {table}, ask: {table} × ? ={' '}
          {groups * table}
        </p>
      </section>

      <div className="row two">
        <button className="cta" onClick={() => onPractice('mul')}>
          × Multiply 🎮
        </button>
        <button className="cta alt" onClick={() => onPractice('div')}>
          ÷ Divide 🎮
        </button>
      </div>
    </main>
  );
}
