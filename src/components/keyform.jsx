function KeyForm( {rootNote, keyQuality, setRootNote, setKeyQuality, toggleForm} ) {
    const notes = [
        "A", "A#", "B",
        "C", "C#", "D",
        "D#", "E", "F",
        "F#", "G", "G#"
    ];

    const handleQualityChange = (event) => {
        setKeyQuality(event.target.value);
    }

    const handleRootChange = (event) => {
        setRootNote(event.target.value);
    }

    return (
        <div>
            <h1>Select Your Key</h1>

            <select value={rootNote} onChange={handleRootChange}>
                {notes.map((root, i) => (
                    <option key={i} value={root}>
                        {root}
                    </option>
                ))}
            </select>

            <select value={keyQuality} onChange={handleQualityChange}>
                <option value="Major">major</option>
                <option value="Minor">minor</option>
            </select>

            <br />
            
            <button onClick={toggleForm}>Go!</button>
        </div>
    );
}

export default KeyForm;
