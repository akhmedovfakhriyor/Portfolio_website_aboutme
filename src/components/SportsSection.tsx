import { useState } from 'react';
import { SPORTS_DATA } from '../data/portfolioData';
import { RubiksCubeWidget } from './RubiksCubeWidget';

export function SportsSection() {
  const [tab,setTab] = useState('Running');
  const {running, teamSports, speedcubing} = SPORTS_DATA;
  return <section id="sports">
    <div className="wrap">
      <div className="section-head">
        <div>
          <div className="eyebrow">✦ &nbsp; Life</div>
          <h2>Beyond <em>code</em></h2>
        </div>
        <div className="filters">{['Running','Team sports','Speedcubing'].map(name =>
          <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>
        )}</div>
      </div>
      {tab === 'Running' && <div className="split journal">
        <div>
          <h3>{running.headline}</h3>
          <p>Progressive distance building, aerobic efficiency & pace discipline across all tempos.</p>
          <strong className="personal-best">{running.longestDistance}</strong>
          <p>{running.time} &nbsp; · &nbsp; {running.pace} &nbsp; · &nbsp; {SPORTS_DATA.marathon.club}</p>
        </div>
        <div>{running.records.map(record => <div className="record" key={record.distance}>
          <b>{record.distance}</b><span>{record.category}</span><code>{record.tempo}</code>
        </div>)}</div>
      </div>}
      {tab === 'Team sports' && <div className="team journal">{teamSports.map(item =>
        <div key={item.sport}><small>{item.position}</small><h3>{item.sport}</h3><p>{item.description}</p></div>
      )}</div>}
      <div hidden={tab !== 'Speedcubing'}>
        <div className="split journal">
          <div>
            <h3>Speedcubing</h3>
            <p>{speedcubing.method}</p>
            <strong className="personal-best">{speedcubing.singlePB}</strong>
            <p>Ao5 &nbsp; {speedcubing.ao5PB} &nbsp; · &nbsp; Ao12 &nbsp; {speedcubing.ao12PB}</p>
            <p>{speedcubing.cubes.join(' · ')}</p>
          </div>
          <RubiksCubeWidget/>
        </div>
      </div>
      <blockquote>“Systems require structure; art breathes soul into logic; athletics forges the vessel.”</blockquote>
    </div>
  </section>;
}
