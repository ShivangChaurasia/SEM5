import React, {useReducer} from 'react';
export default function Counter2(){
    const [state, dispatch] = useReducer(reduce, {count:0 , step:5});
    function reduce(state,action){
        if(action.type==="INCREMENT"){
            return {...state,count: state.count + state.step};
        }
        if(action.type==="DECREMENT"){
            return {...state,count: state.count - state.step};
        }
    }
    return(
        <>
            <div class="space-y-4 space-x-4 border-2 border-white-500 rounded m-4 p-4">
                <h1>Count: {state.count} </h1>
                <button onClick={()=>dispatch({type:"INCREMENT"})} >Increment</button>
                <button onClick={()=>dispatch({type:"DECREMENT"})} >Decrement</button>
            </div>
        </>
    )
}