import { useState,useRef } from "react"

export default function Counter() {
    const [count,setCount] = useState(0);
    const prevCount = useRef(0);

    function increment(){
        prevCount.current = count;
        setCount(count + 1);
    }
    function decrement(){
        prevCount.current = count;
        setCount(count - 1);
    }
  return (
    <div>
        <h1>Current: {count} (Previous: {prevCount.current})</h1>
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
    </div>

  
  )
}
