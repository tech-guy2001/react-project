import React, { useState, useEffect } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
  
    useEffect(() => {
      console.log("Count changed:", count);
    },[count]);
  
    return (
      <>
        <h2>{count}</h2>
        <h2>{name}</h2>
  
        <button onClick={() => setCount(count + 1)}>Increase</button>
  
        <input
          placeholder="Enter name"
          onChange={(e) => setName(e.target.value)}
        />
      </>
    );
}

export default Counter;