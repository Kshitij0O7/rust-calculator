import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [error, setError] = useState("");

  const handleNumber = (num) => {
    setError("");
    if (display === "0" || display === "Error") {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op) => {
    setError("");
    if (display !== "Error") {
      setDisplay(display + op);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setExpression("");
    setError("");
  };

  const handleDelete = () => {
    setError("");
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
    }
  };

  const handleEquals = async () => {
    if (display === "Error" || display === "0") return;
    
    try {
      setExpression(display);
      const result = await invoke("calculate", { expression: display });
      setDisplay(result.toString());
    } catch (err) {
      setError(err);
      setDisplay("Error");
    }
  };

  const handleDecimal = () => {
    setError("");
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  return (
    <div className="calculator">
      <div className="calculator-header">
        <h1>Rust Calculator</h1>
        <p>Powered by Tauri + React</p>
      </div>
      
      <div className="calculator-display">
        <div className="expression">{expression}</div>
        <div className="result">{display}</div>
        {error && <div className="error">{error}</div>}
      </div>

      <div className="calculator-buttons">
        <div className="button-row">
          <button className="btn btn-clear" onClick={handleClear}>C</button>
          <button className="btn btn-operator" onClick={handleDelete}>⌫</button>
          <button className="btn btn-operator" onClick={() => handleOperator("/")}>/</button>
          <button className="btn btn-operator" onClick={() => handleOperator("*")}>×</button>
        </div>
        
        <div className="button-row">
          <button className="btn btn-number" onClick={() => handleNumber("7")}>7</button>
          <button className="btn btn-number" onClick={() => handleNumber("8")}>8</button>
          <button className="btn btn-number" onClick={() => handleNumber("9")}>9</button>
          <button className="btn btn-operator" onClick={() => handleOperator("-")}>-</button>
        </div>
        
        <div className="button-row">
          <button className="btn btn-number" onClick={() => handleNumber("4")}>4</button>
          <button className="btn btn-number" onClick={() => handleNumber("5")}>5</button>
          <button className="btn btn-number" onClick={() => handleNumber("6")}>6</button>
          <button className="btn btn-operator" onClick={() => handleOperator("+")}>+</button>
        </div>
        
        <div className="button-row">
          <button className="btn btn-number" onClick={() => handleNumber("1")}>1</button>
          <button className="btn btn-number" onClick={() => handleNumber("2")}>2</button>
          <button className="btn btn-number" onClick={() => handleNumber("3")}>3</button>
          <button className="btn btn-equals" onClick={handleEquals} rowSpan="2">=</button>
        </div>
        
        <div className="button-row">
          <button className="btn btn-number btn-zero" onClick={() => handleNumber("0")}>0</button>
          <button className="btn btn-number" onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
