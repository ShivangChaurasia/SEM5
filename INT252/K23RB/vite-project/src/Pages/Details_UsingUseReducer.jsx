import React, { useReducer } from "react"

export default function Details(){
    const [state, dispatch] = useReducer(reduce, { username: "", password: "", email: "" });

    function reduce(state, action) {
        if (action.type === "UPDATE_USERNAME") {
            return { ...state, username: action.payload };
        }
        if (action.type === "UPDATE_PASSWORD") {
            return { ...state, password: action.payload };
        }
        if (action.type === "UPDATE_EMAIL") {
            return { ...state, email: action.payload };
        }
        return state;
    }
    return(
        <>
            <div>
                <div className="flex space-x-2 m-2 p-4 justify-center">
                    <h3>Username: </h3>
                    <input placeholder="UserName" className="p-2 rounded-md" type="text" value={state.username} onChange={(e) => dispatch({ type: 'UPDATE_USERNAME', payload: e.target.value })} />
                </div>
                <div className="flex space-x-2 m-2 p-4 justify-center">
                    <h3>Password:</h3>
                    <input placeholder="Password" className="p-2 rounded-md" type="password" value={state.password} onChange={(e) => dispatch({ type: 'UPDATE_PASSWORD', payload: e.target.value })} />
                </div>
                <div className="flex space-x-2 m-2 p-4 justify-center">
                    <h3>Email:</h3>
                    <input placeholder="Email" className="p-2 rounded-md" type="email" value={state.email} onChange={(e) => dispatch({ type: 'UPDATE_EMAIL', payload: e.target.value })} />
                </div>
            </div>
            <div>
                <h2>Display Details:</h2>
                <p>UserName:{state.username}</p>
                <p>Password:{state.password} </p>
                <p>Email: {state.email}</p>
            </div>
        </>
    )
}