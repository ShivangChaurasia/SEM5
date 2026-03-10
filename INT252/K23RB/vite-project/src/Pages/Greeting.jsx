import React, {Component} from 'react';

export default class Greeting extends Component {
    constructor(){
        super();
        console.log("Constructor fn is called");
    }
    componentDidMount(){
        console.log("Component did mount fn is called");
    }
    render(){
        console.log("Render fn is called");
        return(
            <div>
                <h2>Hello, Welcome to React World!</h2>
            </div>
        )
    }
}