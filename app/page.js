"use client"
import React, { useState } from 'react';
export default function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isAdvanced, setIsAdvanced] = useState(false);
  const [memory, setMemory] = useState(0);

  const handleNumber = (num) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op) => {
    if (display === 'Error') return;
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleEquals = () => {
    try {
      const fullEquation = equation + display;
      const result = eval(fullEquation.replace('×', '*').replace('÷', '/'));
      setDisplay(String(result));
      setEquation('');
    } catch (error) {
      setDisplay('Error');
      setEquation('');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleScientific = (func) => {
    try {
      const num = parseFloat(display);
      let result;
      switch (func) {
        case 'sin':
          result = Math.sin(num * Math.PI / 180);
          break;
        case 'cos':
          result = Math.cos(num * Math.PI / 180);
          break;
        case 'tan':
          result = Math.tan(num * Math.PI / 180);
          break;
        case 'log':
          result = Math.log10(num);
          break;
        case 'ln':
          result = Math.log(num);
          break;
        case 'sqrt':
          result = Math.sqrt(num);
          break;
        case 'square':
          result = num * num;
          break;
        case 'cube':
          result = num * num * num;
          break;
        case 'inv':
          result = 1 / num;
          break;
        case 'pi':
          result = Math.PI;
          break;
        case 'e':
          result = Math.E;
          break;
        default:
          result = num;
      }
      setDisplay(String(result));
    } catch (error) {
      setDisplay('Error');
    }
  };

  const handleMemory = (action) => {
    const num = parseFloat(display);
    switch (action) {
      case 'MC':
        setMemory(0);
        break;
      case 'MR':
        setDisplay(String(memory));
        break;
      case 'M+':
        setMemory(memory + num);
        break;
      case 'M-':
        setMemory(memory - num);
        break;
    }
  };

  const Button = ({ children, onClick, className = '', variant = 'default' }) => {
    const baseClass = "h-14 rounded-lg font-medium text-lg transition-all active:scale-95";
    const variants = {
      default: "bg-gray-700 hover:bg-gray-600 text-white",
      operator: "bg-blue-600 hover:bg-blue-500 text-white",
      equals: "bg-green-600 hover:bg-green-500 text-white",
      clear: "bg-red-600 hover:bg-red-500 text-white",
      scientific: "bg-purple-600 hover:bg-purple-500 text-white text-sm"
    };
    
    return (
      <button
        onClick={onClick}
        className={`${baseClass} ${variants[variant]} ${className}`}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-800 rounded-2xl shadow-2xl p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <svg className="text-blue-400" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="4" y="2" width="16" height="20" rx="2"/>
                <line x1="8" y1="6" x2="16" y2="6"/>
                <line x1="8" y1="10" x2="16" y2="10"/>
                <line x1="8" y1="14" x2="16" y2="14"/>
                <line x1="8" y1="18" x2="16" y2="18"/>
              </svg>
              <h1 className="text-xl font-bold text-white">Calculator</h1>
            </div>
            <button
              onClick={() => setIsAdvanced(!isAdvanced)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isAdvanced ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300'
              }`}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 2v20M2 12h20"/>
              </svg>
              <span className="text-sm">{isAdvanced ? 'Advanced' : 'Basic'}</span>
            </button>
          </div>

          {/* Display */}
          <div className="bg-gray-900 rounded-xl p-4 mb-4">
            <div className="text-gray-400 text-sm h-6 truncate">{equation}</div>
            <div className="text-white text-4xl font-bold text-right truncate">{display}</div>
            {memory !== 0 && (
              <div className="text-blue-400 text-xs text-right mt-1">M: {memory}</div>
            )}
          </div>

          {/* Advanced Functions */}
          {isAdvanced && (
            <div className="grid grid-cols-4 gap-2 mb-4">
              <Button variant="scientific" onClick={() => handleScientific('sin')}>sin</Button>
              <Button variant="scientific" onClick={() => handleScientific('cos')}>cos</Button>
              <Button variant="scientific" onClick={() => handleScientific('tan')}>tan</Button>
              <Button variant="scientific" onClick={() => handleScientific('log')}>log</Button>
              <Button variant="scientific" onClick={() => handleScientific('ln')}>ln</Button>
              <Button variant="scientific" onClick={() => handleScientific('sqrt')}>√</Button>
              <Button variant="scientific" onClick={() => handleScientific('square')}>x²</Button>
              <Button variant="scientific" onClick={() => handleScientific('cube')}>x³</Button>
              <Button variant="scientific" onClick={() => handleScientific('inv')}>1/x</Button>
              <Button variant="scientific" onClick={() => handleScientific('pi')}>π</Button>
              <Button variant="scientific" onClick={() => handleScientific('e')}>e</Button>
              <Button variant="scientific" onClick={() => handleOperator('^')}>x^y</Button>
            </div>
          )}

          {/* Memory Functions */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            <Button onClick={() => handleMemory('MC')} className="text-sm">MC</Button>
            <Button onClick={() => handleMemory('MR')} className="text-sm">MR</Button>
            <Button onClick={() => handleMemory('M+')} className="text-sm">M+</Button>
            <Button onClick={() => handleMemory('M-')} className="text-sm">M-</Button>
          </div>

          {/* Main Keypad */}
          <div className="grid grid-cols-4 gap-2">
            <Button variant="clear" onClick={handleClear}>C</Button>
            <Button className='bg-red-600' onClick={handleBackspace}>Del</Button>
            <Button variant="operator" onClick={() => handleOperator('%')}>%</Button>
            <Button variant="operator" onClick={() => handleOperator('÷')}>÷</Button>

            <Button onClick={() => handleNumber('7')}>7</Button>
            <Button onClick={() => handleNumber('8')}>8</Button>
            <Button onClick={() => handleNumber('9')}>9</Button>
            <Button variant="operator" onClick={() => handleOperator('×')}>×</Button>

            <Button onClick={() => handleNumber('4')}>4</Button>
            <Button onClick={() => handleNumber('5')}>5</Button>
            <Button onClick={() => handleNumber('6')}>6</Button>
            <Button variant="operator" onClick={() => handleOperator('-')}>-</Button>

            <Button onClick={() => handleNumber('1')}>1</Button>
            <Button onClick={() => handleNumber('2')}>2</Button>
            <Button onClick={() => handleNumber('3')}>3</Button>
            <Button variant="operator" onClick={() => handleOperator('+')}>+</Button>

            <Button onClick={() => handleNumber('0')} className="col-span-2">0</Button>
            <Button onClick={handleDecimal}>.</Button>
            <Button variant="equals" onClick={handleEquals}>=</Button>
          </div>
        </div>
      </div>
    </div>
  );
}