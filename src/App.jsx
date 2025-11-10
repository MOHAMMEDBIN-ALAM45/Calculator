import { useState } from 'react'
import './App.css'

const App = () => {
  const [display, setDisplay] = useState('0')
  const [equation, setEquation] = useState('')
  const [prevNumber, setPrevNumber] = useState('')
  const [operation, setOperation] = useState('')
  const [newNumber, setNewNumber] = useState(true)

  const inputNumber = (num) => {
    if (newNumber || display === '0') {
      setDisplay(num)
      setNewNumber(false)
    } else {
      setDisplay(display + num)
    }
  }

  const inputDecimal = () => {
    if (newNumber) {
      setDisplay('0.')
      setNewNumber(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const inputOperation = (op) => {
    if (op === '+/-') {
      const current = parseFloat(display)
      setDisplay((current * -1).toString())
      return
    }
    if (operation && !newNumber) {
      calculateResult()
    }
    setPrevNumber(display)
    setOperation(op)
    setNewNumber(true)
    setEquation(`${display} ${op} `)
  }

  const calculateResult = () => {
    if (!operation || newNumber) return

    const prev = parseFloat(prevNumber)
    const current = parseFloat(display)
    let result = 0

    switch (operation) {
      case '+':
        result = prev + current
        break
      case '-':
        result = prev - current
        break
      case '×':
        result = prev * current
        break
      case '÷':
        result = prev / current
        break
      case '%':
        result = prev * (current / 100)
        break
      default:
        return
    }

    setDisplay(result.toString())
    setEquation('')
    setOperation('')
    setNewNumber(true)
  }

  const clearDisplay = () => {
    setDisplay('0')
    setEquation('')
    setPrevNumber('')
    setOperation('')
    setNewNumber(true)
  }
  return (
    <div className="calculator">
      <div className="display">
        <div className="equation">{equation}</div>
        <div className="current-value">{display}</div>
      </div>
      <div className="buttons">
        <button onClick={clearDisplay} className="btn clear">AC</button>
        <button onClick={() => inputOperation('+/-')} className='btn operator'>+/-</button>
        <button onClick={() => inputOperation('%')} className='btn operator'>%</button>
        <button onClick={() => inputOperation('÷')} className="btn operator">÷</button>

        <button onClick={() => inputNumber('9')} className="btn">9</button>
        <button onClick={() => inputNumber('8')} className="btn">8</button>
        <button onClick={() => inputNumber('7')} className="btn">7</button>
        <button onClick={() => inputOperation('×')} className="btn operator">×</button>

        <button onClick={() => inputNumber('6')} className="btn">6</button>
        <button onClick={() => inputNumber('5')} className="btn">5</button>
        <button onClick={() => inputNumber('4')} className="btn">4</button>
        <button onClick={() => inputOperation('-')} className="btn operator">-</button>

        <button onClick={() => inputNumber('3')} className="btn">3</button>
        <button onClick={() => inputNumber('2')} className="btn">2</button>
        <button onClick={() => inputNumber('1')} className="btn">1</button>
        <button onClick={() => inputOperation('+')} className="btn operator">+</button>

        <button onClick={() => inputNumber('0')} className="btn zero">0</button>
        <button onClick={inputDecimal} className="btn">.</button>
        <button onClick={calculateResult} className="btn operator">=</button>


      </div>
    </div>
  )
}

export default App