import { useState } from 'react'
import './App.css'

const students = [
  { name: 'Harry', surname: 'Potter', house: 'Gryffindor', initials: 'HP', tone: 'scarlet' },
  { name: 'Hermione', surname: 'Granger', house: 'Gryffindor', initials: 'HG', tone: 'gold' },
  { name: 'Ron', surname: 'Weasley', house: 'Gryffindor', initials: 'RW', tone: 'rust' },
  { name: 'Luna', surname: 'Lovegood', house: 'Ravenclaw', initials: 'LL', tone: 'blue' },
  { name: 'Draco', surname: 'Malfoy', house: 'Slytherin', initials: 'DM', tone: 'green' },
]

function HogwartsLandscape() {
  return (
    <svg className="landscape" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0.18" y2="1">
          <stop stopColor="#fb7654" />
          <stop offset=".45" stopColor="#ec4d50" />
          <stop offset="1" stopColor="#52335c" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#367e83" />
          <stop offset="1" stopColor="#173c50" />
        </linearGradient>
        <linearGradient id="castle" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#473b5b" />
          <stop offset="1" stopColor="#211f39" />
        </linearGradient>
        <linearGradient id="train" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#b83e35" />
          <stop offset="1" stopColor="#4e2936" />
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop stopColor="#ffd17b" stopOpacity=".9" />
          <stop offset="1" stopColor="#ff9b61" stopOpacity="0" />
        </radialGradient>
        <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <pattern id="waterLines" width="120" height="28" patternUnits="userSpaceOnUse">
          <path d="M5 10h48m18 10h38" stroke="#e99576" strokeOpacity=".28" strokeWidth="2" />
        </pattern>
      </defs>

      <rect width="1600" height="1000" fill="url(#sky)" />
      <circle cx="1190" cy="310" r="260" fill="url(#sunGlow)" />
      <circle cx="1190" cy="310" r="78" fill="#ffd796" opacity=".82" />
      <path d="M0 425 225 355l180 63 217-108 180 101 203-120 195 108 160-84 240 94v207H0Z" fill="#a34853" opacity=".6" />
      <path d="m0 508 205-86 185 68 211-99 163 88 218-91 218 109 190-85 210 78v151H0Z" fill="#56394f" />

      {/* Castle silhouette: layered towers, warm windows, and a broad central keep. */}
      <g className="castle" fill="url(#castle)">
        <path d="M546 478h526v210H546z" />
        <path d="M612 399h140v289H612zM883 391h128v297H883z" />
        <path d="M523 478h176l-88-132zM858 476h178l-89-139z" />
        <path d="M726 452h171v236H726zM746 368h131v320H746z" />
        <path d="M731 370h162L812 236z" />
        <path d="M578 398h207v35H578zM858 387h162v33H858z" />
        <path d="M569 453h52v235h-52zM993 433h57v255h-57z" />
        <path d="M556 452h77l-38-104zM982 432h80l-39-104z" />
        <path d="M658 317h52v164h-52zM924 297h49v151h-49zM790 262h42v179h-42z" />
        <path d="m649 318 35-78 35 78zM915 298l33-73 34 73zM782 263l29-76 30 76z" />
        <path d="M706 564q94-116 188 0v124H706z" fill="#1a2037" />
        <path d="M565 512h35v42h-35zM627 512h35v42h-35zM929 505h35v42h-35zM988 505h35v42h-35zM751 475h31v44h-31zM857 475h31v44h-31zM674 356h20v32h-20zM939 336h18v31h-18zM801 301h20v34h-20z" fill="#ffbf72" opacity=".9" />
        <path d="M537 685h548v22H537z" fill="#1f2039" />
      </g>

      <path d="M0 651q243-63 420 6t349-3 396 2 435-8v352H0Z" fill="url(#lake)" />
      <path d="M0 670q243-63 420 6t349-3 396 2 435-8v333H0Z" fill="url(#waterLines)" opacity=".75" />
      <path d="M0 671q243-63 420 6t349-3 396 2 435-8" fill="none" stroke="#f7a26b" strokeOpacity=".7" strokeWidth="3" />

      {/* Express and track in the foreground. */}
      <g className="express">
        <ellipse cx="437" cy="827" rx="407" ry="62" fill="#241d31" opacity=".5" filter="url(#softGlow)" />
        <path d="M69 735h650v154H69z" fill="url(#train)" stroke="#e57952" strokeWidth="4" />
        <path d="M69 735h650v23H69z" fill="#e6a057" />
        <path d="M91 774h620v10H91z" fill="#572d3a" />
        <path d="M92 798h620v6H92z" fill="#f0b362" opacity=".72" />
        <path d="M109 777h85v89h-85zM219 777h85v89h-85zM329 777h85v89h-85zM439 777h85v89h-85zM549 777h85v89h-85z" fill="#f4a661" />
        <path d="M116 784h71v69h-71zM226 784h71v69h-71zM336 784h71v69h-71zM446 784h71v69h-71zM556 784h71v69h-71z" fill="#394558" />
        <path d="M194 777v89m110-89v89m110-89v89m110-89v89m110-89v89" stroke="#d05b48" strokeWidth="9" />
        <path d="M719 770h94l45 39v80H719z" fill="#6a3039" stroke="#e58a55" strokeWidth="4" />
        <circle cx="788" cy="831" r="38" fill="#29253a" stroke="#c9754e" strokeWidth="10" />
        <circle cx="788" cy="831" r="18" fill="#e8aa65" />
        <path d="M750 778h63v50h-63z" fill="#344255" />
        <circle cx="819" cy="790" r="8" fill="#ffe1a0" />
        <path d="M68 887h765" stroke="#201d2d" strokeWidth="15" />
        <path d="M96 905h740M144 887v37m100-37v37m100-37v37m100-37v37m100-37v37m100-37v37m100-37v37" stroke="#b97857" strokeWidth="7" />
        <circle cx="132" cy="892" r="28" fill="#292438" stroke="#a85849" strokeWidth="9" />
        <circle cx="663" cy="892" r="28" fill="#292438" stroke="#a85849" strokeWidth="9" />
      </g>

      <g fill="#ffdda0" opacity=".8">
        <circle cx="310" cy="188" r="2"/><circle cx="455" cy="230" r="2"/><circle cx="1370" cy="181" r="2"/><circle cx="1450" cy="341" r="2"/><circle cx="1030" cy="172" r="2"/><circle cx="1260" cy="493" r="2"/>
      </g>
    </svg>
  )
}

function App() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const [showCharacters, setShowCharacters] = useState(false)

  return (
    <main className="arrival-screen">
      <HogwartsLandscape />
      <div className="scene-grain" aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#arrival" aria-label="Hogwarts portfolio home">
          <span className="brand-crest" aria-hidden="true"><span>H</span></span>
          <span className="brand-copy"><strong>Hogwarts</strong><small>School of Witchcraft &amp; Wizardry</small></span>
        </a>
        <div className="topbar-meta"><span className="live-dot" /> <span>SCOTTISH HIGHLANDS</span><i /> <span>47°34′N 13°38′W</span></div>
        <div className="map-teaser" aria-label="The Marauder's Map will guide visitors through Hogwarts">
          <span className="map-mark" aria-hidden="true">✦</span><span>Marauder’s Map</span><span className="map-key">SOON</span>
        </div>
      </header>

      <section className="arrival-copy" id="arrival">
        <div className="eyebrow"><span className="eyebrow-line" /> <span>YOUR STORY, IN A WORLD OF ITS OWN</span></div>
        <h1>The next stop<br />is <em>Hogwarts.</em></h1>
        <p className="intro-copy">A portfolio you can wander through.<br />The Express is waiting.</p>
        <div className="arrival-actions">
          <button className="primary-action" onClick={() => setShowCharacters(true)}>
            <span>{selectedStudent ? `Continue as ${students.find((student) => student.initials === selectedStudent)?.name}` : 'Choose your character'}</span><span className="action-arrow" aria-hidden="true">↗</span>
          </button>
          <span className="boarding-note"><span className="boarding-rule" /> BOARDING BEGINS SOON</span>
        </div>
      </section>

      <div className="castle-caption"><span className="caption-star">✳</span><span>HOGWARTS CASTLE</span><span className="caption-rule" /><span>THE HIGHLANDS, SCOTLAND</span></div>

      <footer className="bottom-bar">
        <div className="footnote"><span className="footnote-icon">9¾</span><span><strong>THE HOGWARTS EXPRESS</strong><small>Platform nine and three-quarters · One-way to your next chapter</small></span></div>
        <div className="arrival-count"><span className="arrival-count-label">ARRIVAL</span><span>01</span><span className="count-divider">/</span><span>05</span></div>
        <div className="scroll-cue"><span>YOUR JOURNEY STARTS HERE</span><span className="scroll-line" /></div>
      </footer>

      {showCharacters && (
        <div className="character-backdrop" role="presentation" onClick={() => setShowCharacters(false)}>
          <section className="character-panel" role="dialog" aria-modal="true" aria-labelledby="character-title" onClick={(event) => event.stopPropagation()}>
            <button className="close-panel" onClick={() => setShowCharacters(false)} aria-label="Close character selection">×</button>
            <div className="panel-kicker"><span /> THE FIRST CHOICE</div>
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
            <div className="panel-footer"><span>YOUR ADVENTURE STARTS AT PLATFORM 9¾</span><button className="reserve-button" disabled={!selectedStudent} onClick={() => setShowCharacters(false)}>{selectedStudent ? 'Save my choice' : 'Select a character'} <span>→</span></button></div>
            <p className="phase-note">The train is being prepared. Character selection is ready; the world opens in a later phase.</p>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
