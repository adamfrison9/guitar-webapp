import { useState } from 'react'
import ChordWindow from './components/chordwindow.jsx'
import KeyWindow from './components/keywindow.jsx'
import './index.css'

function App() {
    const [tabOpen, setTabOpen] = useState("ChordWindow");

    return (
        <div>
            <button disabled={tabOpen==="ChordWindow"} onClick={() => setTabOpen("ChordWindow")}>Chord Library</button>
            <button disabled={tabOpen==="KeyWindow"} onClick={() => setTabOpen("KeyWindow")}>Key Library</button>

            {tabOpen === "ChordWindow" ? <ChordWindow /> : <KeyWindow />}
        </div>
    );
}

export default App;
