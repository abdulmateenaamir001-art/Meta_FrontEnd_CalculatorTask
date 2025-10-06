import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  function inputNumber(num) {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  }

  function inputOperator(nextOperator) {
    const inputValue = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }
    setWaitingForOperand(true);
    setOperation(nextOperator);
  }

  function calculate(firstValue, secondValue, operation) {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  }

  function performCalculation() {
    const inputValue = parseFloat(display);
    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  }

  function clear() {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  }

  function backspace() {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  }

  function negate() {
    setDisplay(String(-parseFloat(display)));
  }

  function percent() {
    setDisplay(String(parseFloat(display) / 100));
  }

  function sin() {
    setDisplay(String(Math.sin(parseFloat(display) * Math.PI / 180)));
  }

  function cos() {
    setDisplay(String(Math.cos(parseFloat(display) * Math.PI / 180)));
  }

  function tan() {
    setDisplay(String(Math.tan(parseFloat(display) * Math.PI / 180)));
  }

  function log() {
    setDisplay(String(Math.log10(parseFloat(display))));
  }

  function ln() {
    setDisplay(String(Math.log(parseFloat(display))));
  }

  function sqrt() {
    setDisplay(String(Math.sqrt(parseFloat(display))));
  }

  function pi() {
    setDisplay(String(Math.PI));
  }

  function e() {
    setDisplay(String(Math.E));
  }

  return (
    <div className="App">
      <h1>Scientific Calculator</h1>
      <div className="calculator">
        <div className="display">{display}</div>
        <div className="buttons">
          <button className="function" onClick={sin}>sin</button>
          <button className="function" onClick={cos}>cos</button>
          <button className="function" onClick={tan}>tan</button>
          <button className="function" onClick={log}>log</button>
          <button className="function" onClick={ln}>ln</button>
          <button className="function" onClick={sqrt}>√</button>
          <button onClick={pi}>π</button>
          <button onClick={e}>e</button>
          <button onClick={() => inputNumber(7)}>7</button>
          <button onClick={() => inputNumber(8)}>8</button>
          <button onClick={() => inputNumber(9)}>9</button>
          <button className="operator" onClick={() => inputOperator('/')}>/</button>
          <button onClick={() => inputNumber(4)}>4</button>
          <button onClick={() => inputNumber(5)}>5</button>
          <button onClick={() => inputNumber(6)}>6</button>
          <button className="operator" onClick={() => inputOperator('*')}>*</button>
          <button onClick={() => inputNumber(1)}>1</button>
          <button onClick={() => inputNumber(2)}>2</button>
          <button onClick={() => inputNumber(3)}>3</button>
          <button className="operator" onClick={() => inputOperator('-')}>-</button>
          <button onClick={() => inputNumber(0)}>0</button>
          <button onClick={() => inputNumber('.')}>.</button>
          <button className="equals" onClick={performCalculation}>=</button>
          <button className="operator" onClick={() => inputOperator('+')}>+</button>
          <button className="clear" onClick={backspace}>DEL</button>
          <button onClick={percent}>%</button>
          <button className="clear" onClick={clear}>C</button>
        </div>
      </div>
    </div>
  );
}

export default App;
