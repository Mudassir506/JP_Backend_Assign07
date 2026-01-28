import React, { useState, useEffect } from 'react';
import { Calculator, CalculatorState } from './calculator/Calculator';
import { Button } from './components/Button';
import { Display } from './components/Display';
import './App.css';

const App: React.FC = () => {
  const [calculator] = useState(() => new Calculator());
  const [state, setState] = useState<CalculatorState>(calculator.getState());

  const handleDigit = (digit: string) => {
    setState(calculator.inputDigit(digit));
  };

  const handleOperation = (operation: '+' | '-' | '*' | '/' | '=') => {
    setState(calculator.inputOperation(operation));
  };

  const handleClear = () => {
    setState(calculator.clear());
  };

  const handleClearEntry = () => {
    setState(calculator.clearEntry());
  };

  const handleDecimal = () => {
    setState(calculator.inputDecimal());
  };

  return (
    <div className="calculator-app">
      <div className="calculator">
        <Display value={state.display} />
        
        <div className="calculator-buttons">
          <div className="button-row">
            <Button onClick={handleClear} className="clear">C</Button>
            <Button onClick={handleClearEntry} className="clear-entry">CE</Button>
            <Button onClick={() => handleOperation('/')} className="operation">÷</Button>
            <Button onClick={() => handleOperation('*')} className="operation">×</Button>
          </div>
          
          <div className="button-row">
            <Button onClick={() => handleDigit('7')}>7</Button>
            <Button onClick={() => handleDigit('8')}>8</Button>
            <Button onClick={() => handleDigit('9')}>9</Button>
            <Button onClick={() => handleOperation('-')} className="operation">-</Button>
          </div>
          
          <div className="button-row">
            <Button onClick={() => handleDigit('4')}>4</Button>
            <Button onClick={() => handleDigit('5')}>5</Button>
            <Button onClick={() => handleDigit('6')}>6</Button>
            <Button onClick={() => handleOperation('+')} className="operation">+</Button>
          </div>
          
          <div className="button-row">
            <Button onClick={() => handleDigit('1')}>1</Button>
            <Button onClick={() => handleDigit('2')}>2</Button>
            <Button onClick={() => handleDigit('3')}>3</Button>
            <Button onClick={() => handleOperation('=')} className="equals">=</Button>
          </div>
          
          <div className="button-row">
            <Button onClick={() => handleDigit('0')} className="zero">0</Button>
            <Button onClick={handleDecimal}>.</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
