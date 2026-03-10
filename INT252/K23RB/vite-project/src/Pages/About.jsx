import React, {Component} from 'react';

export default class About extends Component {
    constructor(){
        super();
        console.log("About:Constructor fn is called");
    }
    componentDidMount(){
        console.log("About:Component did mount fn is called");
    }
    render(){
        console.log("About:Render fn is called");
        return(
            <div>
               <h2>About</h2>
            </div>
        )
    }
}