import { useState } from 'react'
import './ChordLibrary.css'
import ChordEntry from './components/chordentry'
import ChordForm from './components/chordform'

function ChordLibrary() {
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
      <ChordEntry rootNote={rootNote} quality={chordQuality} toggleForm={toggleForm} />
    </div>
  );
}

export default ChordLibrary;
