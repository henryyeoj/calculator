import React, { useState } from "react";
import "./App.css";


function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");


  const fullName = "Henry Yeoj Dela Cruz";


  const handleClick = (value) => {
    // If the result is the name, clear it before starting a new input
    if (result === fullName) {
      setInput(value);
      setResult(""); // clear name from display
    } else {
      setInput((prev) => prev + value);
    }
  };


  const handleClear = () => {
    setInput("");
    setResult("");
  };


  const handleEqual = () => {
    try {
      const evalResult = eval(input);
      setResult(evalResult.toString());
    } catch {
      setResult("Error");
    }
  };


  const handleSurname = () => {
    setInput("");
    setResult(fullName);
  };


  return (
    <div className="app">
      <h1>Calculator of Henry Yeoj Dela Cruz - IT3B</h1>
      <div className="calculator">
        <div className="display">
          <div className="input">
            {input && result !== fullName ? `${input}${result ? " =" : ""}` : ""}
          </div>
          <div className="output">{result}</div>
        </div>
        <div className="buttons">
          {["7", "8", "9", "/",
            "4", "5", "6", "*",
            "1", "2", "3", "-",
            "C", "0", "=", "+"].map((btn, i) => (
              <button
                key={i}
                className={
                  isNaN(btn) && btn !== "C" && btn !== "="
                    ? "btn-operator"
                    : btn === "C" || btn === "="
                    ? "btn-action"
                    : "btn-number"
                }
                onClick={() => {
                  if (btn === "C") handleClear();
                  else if (btn === "=") handleEqual();
                  else handleClick(btn);
                }}
              >
                {btn}
              </button>
            ))}
        </div>
        <button className="surname-button" onClick={handleSurname}>
          DELA CRUZ
        </button>
      </div>
    </div>
  );
}


export default App;
