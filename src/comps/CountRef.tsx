import { useState,useRef } from "react"

export default function CountRef() {
    const [show,setShow] = useState(0);
    const clickCount = useRef(0);

    function handleClick(){
        clickCount.current += 1
    }

    function handleShow(){
        setShow(clickCount.current)
    }
  return (
    <div>
       <button onClick={handleClick}>Click Me</button> 
       <button onClick={handleShow}>Show Total Clicks</button>
       <p> Total Clicks: {show}</p>
    </div>
  )
}
