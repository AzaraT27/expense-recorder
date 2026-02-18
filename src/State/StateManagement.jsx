import { useState } from "react"
function StateManagement(){

    let [count, setCount]  = useState(0) 

    function handleInc(){
        setCount(count+1)
        console.log(count)
    }
    function handleDec(){
        setCount(count-1)
        console.log(count)
    }
    function handleReset(){
        setCount(0)
        console.log(count)
    }
    return (
        <>
            <h1>{count}</h1>
            <button onClick={handleClick}>+</button>
            <button onClick={handleDec}>-</button>
            <button onClick={handleReset}>Reset</button>
        </>
    )
}

export default StateManagement