import { useState } from "react";



function Counter(){

    const [count, setCount]=useState(0)

    function incrementCounter(){
        setCount(count+1)
        console.log(count)
    }

    function decrementCounter(){
        
        setCount(count-1)
        
        console.log(count)
    }

    function incrementTwoTimesCounter(){
        setCount(count+2)
        console.log(count)
    }

    function decrementTwoTimesCounter(){
        
        setCount(count-2)
        console.log(count)
    }

    function incrementFiveTimesCounter(){
        setCount(count+5)
        console.log(count)
    }

    function decrementFiveTimesCounter(){
        setCount(count-5)
        console.log(count)
    }

    function resetButton(){
        setCount(0)
        console.log(count)
    }

    return (
        <div className="counter">
            <span className="count">{count}</span>
            <div>
                <button className="click" onClick={incrementCounter}>+1</button>
                <button className="click" onClick={decrementCounter}>-1</button><br/>
                <button className="click" onClick={incrementFiveTimesCounter}>+5</button>
                <button className="click" onClick={decrementFiveTimesCounter}>-5</button><br/>
                <button className="click" onClick={incrementTwoTimesCounter}>+2</button>
                <button className="click" onClick={decrementTwoTimesCounter}>-2</button>

            </div>
            <button className="reset" onClick={resetButton}>Reset!</button>

        </div>
    )
}

export default Counter