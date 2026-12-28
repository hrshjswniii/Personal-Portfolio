import { lazy, Suspense, useState } from 'react'
const ArrivalScene = lazy(() => import('./ArrivalScene'))
import './App.css'

const students = [
  { name: 'Harry', surname: 'Potter', house: 'Gryffindor', initials: 'HP', tone: 'scarlet' },
  { name: 'Hermione', surname: 'Granger', house: 'Gryffindor', initials: 'HG', tone: 'gold' },
  { name: 'Ron', surname: 'Weasley', house: 'Gryffindor', initials: 'RW', tone: 'rust' },
  { name: 'Luna', surname: 'Lovegood', house: 'Ravenclaw', initials: 'LL', tone: 'blue' },
  { name: 'Draco', surname: 'Malfoy', house: 'Slytherin', initials: 'DM', tone: 'green' },
]

function App() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const [showCharacters, setShowCharacters] = useState(false)

  return (
    <main className="arrival-screen">
      <Suspense fallback={<div className='arrival-world' aria-hidden='true' />}><ArrivalScene /></Suspense>
      <div className="scene-grain" aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#arrival" aria-label="Hogwarts portfolio home">
          <span className="brand-crest" aria-hidden="true"><span>H</span></span>
          <span className="brand-copy"><strong>Hogwarts</strong><small>School of Witchcraft &amp; Wizardry</small></span>
        </a>
        <div className="topbar-meta"><span className="live-dot" /><span>SCOTTISH HIGHLANDS</span><i /><span>47°34′N 13°38′W</span></div>
        <div className="map-teaser" aria-label="The Marauder’s Map will guide visitors through Hogwarts">
          <span className="map-mark" aria-hidden="true">✦</span><span>Marauder’s Map</span><span className="map-key">SOON</span>
        </div>
      </header>

      <section className="arrival-copy" id="arrival">
        <div className="eyebrow"><span className="eyebrow-line" /><span>YOUR STORY, IN A WORLD OF ITS OWN</span></div>
        <h1>The next stop<br />is <em>Hogwarts.</em></h1>
        <p className="intro-copy">A portfolio you can wander through.<br />The Express is waiting.</p>
        <div className="arrival-actions">
          <button className="primary-action" onClick={() => setShowCharacters(true)} aria-haspopup="dialog">
            <span>{selectedStudent ? `Continue as ${students.find((student) => student.initials === selectedStudent)?.name}` : 'Choose your character'}</span><span className="action-arrow" aria-hidden="true">↗</span>
          </button>
          <span className="boarding-note"><span className="boarding-rule" />BOARDING BEGINS SOON</span>
        </div>
      </section>

      <div className="castle-caption"><span className="caption-star">✳</span><span>HOGWARTS CASTLE</span><span className="caption-rule" /><span>THE HIGHLANDS, SCOTLAND</span></div>

      <footer className="bottom-bar">
        <div className="footnote"><span className="footnote-icon">9¾</span><span><strong>THE HOGWARTS EXPRESS</strong><small>Platform nine and three-quarters · One-way to your next chapter</small></span></div>
        <div className="arrival-count"><span className="arrival-count-label">ARRIVAL</span><span>01</span><span className="count-divider">/</span><span>05</span></div>
        <div className="scroll-cue"><span>DRAG TO LOOK AROUND</span><span className="scroll-line" /></div>
      </footer>

      {showCharacters && (
        <div className="character-backdrop" role="presentation" onClick={() => setShowCharacters(false)}>
          <section className="character-panel" role="dialog" aria-modal="true" aria-labelledby="character-title" onClick={(event) => event.stopPropagation()}>
            <button className="close-panel" onClick={() => setShowCharacters(false)} aria-label="Close character selection">×</button>
            <div className="panel-kicker"><span />THE FIRST CHOICE</div>
            <h2 id="character-title">Who will you be?</h2>
            <p className="panel-intro">Choose a familiar face for the journey ahead.</p>
            <div className="student-list">
              {students.map((student) => (
                <button key={student.initials} className={`student-option ${student.tone} ${selectedStudent === student.initials ? 'selected' : ''}`} onClick={() => setSelectedStudent(student.initials)} aria-pressed={selectedStudent === student.initials}>
                  <span className="student-monogram">{student.initials}</span>
                  <span className="student-name"><strong>{student.name} {student.surname}</strong><small>{student.house}</small></span>
                  <span className="student-check">{selectedStudent === student.initials ? '✓' : '↗'}</span>
                </button>
              ))}
            </div>
            <div className="panel-footer"><span>YOUR ADVENTURE STARTS AT PLATFORM 9¾</span><button className="reserve-button" disabled={!selectedStudent} onClick={() => setShowCharacters(false)}>{selectedStudent ? 'Save my choice' : 'Select a character'}<span>→</span></button></div>
            <p className="phase-note">Choose your student now. Walking and the castle grounds come in the next phase.</p>
          </section>
        </div>
      )}
    </main>
  )
}

export default App


