
import useCustomHook from './useCustomHook';

export default function Counter() {

  const {count,Increment,Decrement,Reset} = useCustomHook(0);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Counter App (useCallback)</h2>

      <h1>{count}</h1>

      <button onClick={Increment} style={{ margin: "10px" }}>
        Increment
      </button>

      <button onClick={Decrement} style={{ margin: "10px" }}>
        Decrement
      </button>

      <button onClick={Reset} style={{ margin: "10px" }}>
        Reset
      </button>
    </div>
  );
}






























// import React, { useState } from 'react';

// export default function UseCallback(){
//         const [count, setCount] = useState(0);
//         const Child = ({onClick}) => {
//             console.log("Child rendered");
//             return <button onClick={onClick}>child clicked!</button>
//         }

//     return(
//         <>
//           <h1> Count: {count}</h1>
//           <button onClick={() => setCount(count + 1)}>Increase Parent</button>
//           <Child onClick={()=>alert("Child Clicked")}/>

//       </>
//     )

// }