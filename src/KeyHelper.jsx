import { useState } from 'react'
import './KeyHelper.css'
import KeyEntry from './components/keyentry'
import KeyForm from './components/keyform'

function KeyHelper() {
  const [isFormOpen, setIsFormOpen] = useState(true);
  const [rootNote, setRootNote] = useState("C")
  const [keyQuality, setKeyQuality] = useState("Major");

  function toggleForm() {
    setIsFormOpen(!isFormOpen);
  }

  if (isFormOpen) {
    return <KeyForm
      rootNote={rootNote}
      keyQuality={keyQuality}
      setRootNote={setRootNote}
      setKeyQuality={setKeyQuality}
      toggleForm={toggleForm}/>;
  }

  return (
    <div>
      <h1>Key Entry</h1>
      <KeyEntry rootNote={rootNote} quality={keyQuality} toggleForm={toggleForm} />
    </div>
  );
}

export default KeyHelper;
