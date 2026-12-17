import { Key, Chord } from "tonal";
import ChordEntry from "./chordentry";
import { useState } from 'react'

function printChords(chords, quality)
{
    const numeralsUpper = ["I", "II", "III", "IV", "V", "VI", "VII"];
    const numeralsLower = ["i", "ii", "iii", "iv", "v", "vi", "vii"];
    let result = [];
    let chord;

    for (let i = 0; i < chords.length; i++)
    {
        chord = Chord.get(chords[i]);

        result[i] = {
            plaintext: chords[i],
            tonic: chord.tonic,
            quality: chord.quality,
            numeral: ""
        }

        switch (chord.quality) {
            case "Major":
                result[i].numeral = numeralsUpper[i] + ".";
                break;
            case "Minor":
                result[i].numeral = numeralsLower[i] + ".";
                break;
            case "Diminished":
                result[i].numeral = numeralsLower[i] + "°.";
                break;
            default:
                result[i].numeral = numeralsUpper[i] + ".";
                break;
        }
    }

    return result;
}

function ParseChord(text) {
    let chord = Chord.get(text);
    return chord;
}

function KeyEntry ( { quality, rootNote, toggleForm } )
{
    function handleChordChange(target) {
        let chord = ParseChord(target);
        setFocusQuality(chord.quality);
        setFocusRoot(chord.tonic);
    }

    // Find the chord names
    let myKey, myChords;
    switch (quality) {
        case "Major":
            myKey = Key.majorKey(rootNote);
            myChords = myKey.triads;
            break;
        case "Minor":
            myKey = Key.minorKey(rootNote);
            myChords = myKey.natural.triads;
            break;
        default:
            myKey = Key.majorKey(rootNote);
            myChords = myKey.triads;
            break;
    }

    const [focusRoot, setFocusRoot] = useState(rootNote);
    const [focusQuality, setFocusQuality] = useState(quality);
    
    return (
        <div>
            <button onClick={toggleForm}>Back</button> <br />

            <h1>Key of {rootNote} {quality}</h1>

            {printChords(myChords).map((chord, i) =>
            <button key={i} onClick={() => handleChordChange(chord.plaintext)}>{chord.numeral} {chord.plaintext}</button>
            )}

            <ChordEntry quality={focusQuality} rootNote={focusRoot} fullscreen={false}/>
        </div>
    );
}

export default KeyEntry;
