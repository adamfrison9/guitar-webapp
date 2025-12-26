import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ChordLibrary from './components/chordlibrary.jsx'
import KeyLibrary from './components/keylibrary.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChordLibrary />
  </StrictMode>,
)
