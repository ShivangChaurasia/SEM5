// Counter without using useState/Class;


import React from 'react';

class Counter extends React.Component {
    constructor(props){
        super(props);
        this.state ={
            count: 0
        };
    }

    handleInc = () => {
        this.setState((prev) => ({ count: prev.count + 1 }));
    }


    handleDec = () => {
        this.setState((prev) => ({ count: prev.count - 1 }));
    }

    render() {
        return (
            <div>
                <button onClick={this.handleInc}>+</button>
                <span style={{ margin: '0 12px' }}>Counter Value: {this.state.count}</span>
                <button onClick={this.handleDec}>-</button>
            </div>
        );
    }
}

export default Counter;