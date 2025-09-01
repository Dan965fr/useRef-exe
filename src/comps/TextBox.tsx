import { useRef } from "react"

export default function TextBox({onValueChange}) {
    const inputRef = useRef(null);

    function handelChange() {
        if(inputRef.current){
            onValueChange(inputRef.current.value);
        }
    }
  return (
    <input type="text" ref={inputRef} onChange={handelChange} />

    
  )
}
