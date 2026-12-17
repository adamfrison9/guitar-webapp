import { useState } from 'react'
import ChordEntry from './chordentry'
import ChordForm from './chordform'
import '../Window.css'

function ChordWindow() {
  // Define states
  const [isFormOpen, setIsFormOpen] = useState(true);
  const [rootNote, setRootNote] = useState("C")
  const [chordQuality, setChordQuality] = useState("Major");

  function toggleForm() {
    setIsFormOpen(!isFormOpen);
  }

  if (isFormOpen) {
    return <ChordForm
        rootNote={rootNote}
        chordQuality={chordQuality}
        setRootNote={setRootNote}
        setChordQuality={setChordQuality}
        toggleForm={toggleForm}
      />;
  }

  return (
    <div>
      <ChordEntry rootNote={rootNote} quality={chordQuality} toggleForm={toggleForm} fullscreen={true} />
    </div>
  );
}

export default ChordWindow;
