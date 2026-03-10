import React, {useState, useMemo}  from 'react';

export default function LetterCount(){

    const [text, setText] = useState("");
    const LetterCount = useMemo(()=>{
        console.log("Calculating Letter Count...");
        return text.length;
    }, [text])

    return(
        <div class="space-y-4 m-4 p-4 border-2 border-white-500 rounded">
            <h1>Letter Count Component</h1>
            <input placeholder="Enter Text" class="p-2" type="text" onChange={(e)=>setText(e.target.value)} value={text} ></input>
            <p>Length Of the Entered TextL: {LetterCount}</p>
        </div>
    )
}