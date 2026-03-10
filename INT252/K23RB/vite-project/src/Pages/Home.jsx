import React, {Component} from 'react';

export default class Home extends Component {
    constructor(){
        super();
        console.log("Home:Constructor fn is called");
    }
    componentDidMount(){
        console.log("Home:Component did mount fn is called");
    }
    render(){
        console.log("Home:Render fn is called");
        return(
            <div>
               <h2>Home</h2>
            </div>
        )
    }
}