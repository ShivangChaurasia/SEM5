import React, {Component} from 'react';

export default class Contact extends Component {
    constructor(){
        super();
        console.log("Contact:Constructor fn is called");
    }
    componentDidMount(){
        console.log("Contact:Component did mount fn is called");
    }
    render(){
        console.log("Contact:Render fn is called");
        return(
            <div>
               <h2>Contact</h2>
            </div>
        )
    }
}