import { useState,useRef } from "react"

export default function Timer() {
    const [seconds,setSeconds] = useState(0);
    const intervalId = useRef(null);

    function startTimer() {
    if (intervalId.current !== null) return;

    intervalId.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    
  }

  function stopTimer(){
    clearInterval(intervalId.current);
    intervalId.current = null;
  }

  return (
    <div>
        <h1>Seconds: {seconds}</h1>
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
    </div>
  )
}
