import React, {useState, useMemo} from 'react';

export default function Double(){

    const [num, setnum] = useState(1);
    const [num1, setnum1] = useState();
    const [num2, setnum2] = useState();

    const doubled =  useMemo(()=>{
        return num * 2;
    }, [num])

    const Sum = useMemo(()=>{
        console.log("Calculating Sum...");
        return num1 + num2;
    }, [num1, num2])


    return(
        <>
            <div class="mb-4 space-y-2">
                <h1>Double Component</h1>
                <input placeholder='Enter Number to be Doubled' class="p-2 w-80" type='number' onChange={(e)=>{setnum(e.target.value)}} value={num}></input>
                <p>Number: {num}</p>
                <p>Doubled: {doubled}</p>
                <button onClick={()=> setnum(num + 1)}>Increment</button>
            </div>
            <hr></hr>
            <div>
                <h1> ADD NUMBERS</h1>
                <input placeholder='Enter First Number' class="p-2 w-80 mb-2 mt-2" type='number' id='num1' onChange={(e)=>setnum1(e.target.value)} value={num1}></input>
                <br></br>
                <input placeholder='Enter Second Number' class="p-2 w-80 mt-2" type='number' id='num2' onChange={(e)=>setnum2(e.target.value)} value={num2}></input>
                <p>Sum: {Sum}</p>


            </div>
        </>
    )
}