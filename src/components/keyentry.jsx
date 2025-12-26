import { Key, Chord } from "tonal";

function printChords(chords, quality)
{
    const numeralsUpper = ["I", "II", "III", "IV", "V", "VI", "VII"];
    const numeralsLower = ["i", "ii", "iii", "iv", "v", "vi", "vii"];
    let result = [];
    let chord;

    for (let i = 0; i < chords.length; i++)
    {
        chord = Chord.get(chords[i]);

        switch (chord.quality) {
            case "Major":
                result[i] = numeralsUpper[i] + ". " + chords[i];
                break;
            case "Minor":
                result[i] = numeralsLower[i] + ". " + chords[i];
                break;
            case "Diminished":
                result[i] = numeralsLower[i] + "°. " + chords[i];
                break;
            default:
                result[i] = numeralsUpper[i] + ". " + chords[i];
                break;
        }
    }

    return result.join(" ");
}

function KeyEntry ( { quality, rootNote, toggleForm } )
{
    // Find the chord names
    let myKey, myChords;
    switch (quality) {
        case "Major":
            myKey = Key.majorKey("C");
            myChords = myKey.triads;
            break;
        case "Minor":
            myKey = Key.minorKey("C");
            myChords = myKey.natural.triads;
            break;
        default:
            myKey = Key.majorKey("C");
            myChords = myKey.triads;
            break;
    }
    
    return (
        <div>
            <button onClick={toggleForm}>Back</button> <br />

            <h1>Key of {rootNote} {quality}</h1>

            <p>{printChords(myChords)}</p>
        </div>
    );
}

export default KeyEntry;
