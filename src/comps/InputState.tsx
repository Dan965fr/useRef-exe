import { useState } from "react";

export default function InputWithState() {
  const [text, setText] = useState("");
  console.log("render")

  return (
    <div>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
      <button onClick={() => setText("")}>Clear Input</button>
    </div>
  );
}


