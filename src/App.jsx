// src/App.jsx
import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    setCount(prev => prev - 1);
  };

  return (
    <div className="app">
      <h1>Counter App</h1>
      {/* Display format must be EXACTLY: "Count: <value>" */}
      <p>Count: {count}</p>
      {/* Button text must be EXACTLY these strings */}
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
}

export default App;