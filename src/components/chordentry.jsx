import { Note, Interval } from "tonal";
import major from '../assets/MajorDiagram.png'
import minor from '../assets/MinorDiagram.png'

// C minor chord: -, -, 1, b3, 5, 1
// C major chord: 3, 1, 3, 5, 1, 3

function printNotes(notes)
{
    let result = [];
    for (let i = 0; i < notes.length; i++)
    {
        result[i] = notes[i] === "" ? "x" : notes[i];
    }

    return result.join(" ");
}

function ChordEntry( { quality, rootNote, toggleForm, fullscreen } )
{
    // Define strings
    const strings = ["E2", "A2", "D3", "G3", "B3", "E4"]
    let lowString = strings[0];

    // Webpage setup
    let imgDesc = `Diagram of the ${rootNote} ${quality} chord.`
    let imgSource;

    // Define intervals
    let intervals;
    switch (quality) {
        case "Major":
            intervals = ["1P", "5P", "1P", "3M", "5P", "1P"];
            imgSource = major;
            break;
        case "Minor":
            intervals = ["1P", "5P", "1P", "3m", "5P", "1P"];    
            imgSource = minor;
            break;
        default:
            intervals = ["1P", "5P", "1P", "3M", "5P", "1P"];
            imgSource = major;
            break;
    }

    // Transpose strings by proper number of steps
    let myInterval = Note.distance(lowString, rootNote);
    let fret = Interval.semitones(myInterval);
    const notes = intervals.map(Note.transposeFrom(rootNote));

    if (!fullscreen) {
        return (
            <div>
                <h1>{rootNote} {quality} Chord</h1>

                <div className="image-container">
                    <img src={imgSource} alt={imgDesc} />
                    
                    <div className="string-labels">
                        <p>{printNotes(notes)}</p>
                    </div>

                    <div className="fret-labels">
                        <p>{fret+1}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <button onClick={toggleForm}>Back</button> <br />

            <h1>{rootNote} {quality} Chord</h1>

            <div className="image-container">
                <img src={imgSource} alt={imgDesc} />
                
                <div className="string-labels">
                    <p>{printNotes(notes)}</p>
                </div>

                <div className="fret-labels">
                    <p>{fret+1}</p>
                </div>
            </div>
        </div>
    );
}

export default ChordEntry;
