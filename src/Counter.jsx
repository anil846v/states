import { useState } from "react";

function Counter(){
    //we can give any name to this method place setCount
    let [count,setCount] = useState(0);
    function increase(){
        setCount(count+1);
    }
    function decrease(){
        setCount(count-1);
    }
    return(
        <>
        <h1>Counter: {count}</h1>
        <button onClick = {increase}>Increment</button>
        <button onClick = {decrease}>decrements</button>
        </>
    );
}
export default Counter;