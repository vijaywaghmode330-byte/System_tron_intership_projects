import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const BUTTONS = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['HIST', '0', '.', '='],
]

export default function App() {
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const [waitingOperand, setWaitingOperand] = useState(false)
  const [operator, setOperator] = useState(null)
  const [prevValue, setPrevValue] = useState(null)
  const [pressedBtn, setPressedBtn] = useState(null)

  useEffect(() => { fetchHistory() }, [])

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/calculations')
      setHistory(res.data)
    } catch { setHistory([]) }
  }

  const saveCalculation = async (expr, result) => {
    try {
      await axios.post('/api/calculations', { expression: expr, result })
      fetchHistory()
    } catch {}
  }

  const animateBtn = (btn) => {
    setPressedBtn(btn)
    setTimeout(() => setPressedBtn(null), 150)
  }

  const handleNumber = useCallback((num) => {
    if (waitingOperand) {
      setDisplay(num)
      setWaitingOperand(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }, [display, waitingOperand])

  const handleOperator = useCallback((op) => {
    const current = parseFloat(display)
    if (prevValue !== null && !waitingOperand) {
      const result = calculate(prevValue, current, operator)
      setDisplay(String(result))
      setPrevValue(result)
    } else {
      setPrevValue(current)
    }
    setWaitingOperand(true)
    setOperator(op)
    setExpression(display + ' ' + op)
  }, [display, prevValue, operator, waitingOperand])

  const calculate = (a, b, op) => {
    switch(op) {
      case '+': return a + b
      case '−': return a - b
      case '×': return a * b
      case '÷': return b !== 0 ? a / b : 'Error'
      default: return b
    }
  }

  const handleEquals = useCallback(() => {
    if (operator && prevValue !== null) {
      const current = parseFloat(display)
      const result = calculate(prevValue, current, operator)
      const expr = `${prevValue} ${operator} ${current}`
      setDisplay(String(result))
      setExpression(expr + ' =')
      setPrevValue(null)
      setOperator(null)
      setWaitingOperand(true)
      saveCalculation(expr, String(result))
    }
  }, [display, operator, prevValue])

  const handleSpecial = useCallback((btn) => {
    switch(btn) {
      case 'C':
        setDisplay('0')
        setExpression('')
        setPrevValue(null)
        setOperator(null)
        setWaitingOperand(false)
        break
      case '±':
        setDisplay(String(parseFloat(display) * -1))
        break
      case '%':
        setDisplay(String(parseFloat(display) / 100))
        break
      case 'HIST':
        setShowHistory(!showHistory)
        break
    }
  }, [display, showHistory])

  const handleBtn = (btn) => {
    animateBtn(btn)
    if ('0123456789'.includes(btn)) handleNumber(btn)
    else if (btn === '.') {
      if (!display.includes('.')) setDisplay(display + '.')
    }
    else if (['+', '−', '×', '÷'].includes(btn)) handleOperator(btn)
    else if (btn === '=') handleEquals()
    else handleSpecial(btn)
  }

  const getBtnStyle = (btn) => {
    const base = `font-display text-sm font-bold rounded-xl border transition-all duration-100 cursor-pointer select-none
      flex items-center justify-center h-14 active:scale-95
      ${pressedBtn === btn ? 'btn-press' : ''}`
    
    if (btn === '=') return base + ' bg-[#00ff88] text-black border-[#00ff88] shadow-[0_0_20px_#00ff8866] hover:bg-[#00ffaa] hover:shadow-[0_0_30px_#00ff88]'
    if (['+', '−', '×', '÷'].includes(btn)) return base + ' bg-transparent text-[#00ff88] border-[#00ff8844] hover:bg-[#00ff8811] hover:border-[#00ff88]'
    if (['C', '±', '%'].includes(btn)) return base + ' bg-[#1a1a2e] text-[#ff6b6b] border-[#ff6b6b33] hover:bg-[#ff6b6b11] hover:border-[#ff6b6b]'
    if (btn === 'HIST') return base + ' bg-[#1a1a2e] text-[#6b9fff] border-[#6b9fff33] hover:bg-[#6b9fff11] hover:border-[#6b9fff] text-xs'
    return base + ' bg-[#111122] text-white border-[#ffffff11] hover:bg-[#1a1a33] hover:border-[#ffffff22]'
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4"
      style={{background: 'radial-gradient(ellipse at center, #0d0d1a 0%, #050508 100%)'}}>
      
      {/* Background grid */}
      <div className="fixed inset-0 opacity-5"
        style={{backgroundImage: 'linear-gradient(#00ff88 1px, transparent 1px), linear-gradient(90deg, #00ff88 1px, transparent 1px)',
          backgroundSize: '40px 40px'}} />
      
      <div className="relative z-10 w-full max-w-sm">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="font-display text-2xl font-black tracking-widest text-[#00ff88]"
            style={{textShadow: '0 0 20px #00ff88'}}>CALC<span className="text-white">X</span></h1>
          <p className="text-[#ffffff33] text-xs tracking-widest mt-1">MERN STACK CALCULATOR</p>
        </div>

        {/* Main calc body */}
        <div className="rounded-3xl border border-[#00ff8822] p-5"
          style={{background: 'linear-gradient(135deg, #111122 0%, #0a0a15 100%)',
            boxShadow: '0 0 60px #00ff8811, inset 0 1px 0 #ffffff11'}}>
          
          {/* Display */}
          <div className="calc-screen rounded-2xl p-4 mb-5 min-h-[100px] flex flex-col justify-between">
            <div className="text-[#00ff8866] text-xs font-body tracking-widest h-5">
              {expression || '\u00A0'}
            </div>
            <div className="text-right">
              <div className="font-display text-4xl font-bold text-[#00ff88] tracking-wider"
                style={{textShadow: '0 0 15px #00ff88, 0 0 30px #00ff8844'}}
                title={display}>
                {display.length > 10 ? parseFloat(display).toExponential(4) : display}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-4 gap-3">
            {BUTTONS.flat().map((btn) => (
              <button
                key={btn}
                onClick={() => handleBtn(btn)}
                className={getBtnStyle(btn)}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* History Panel */}
        {showHistory && (
          <div className="mt-4 rounded-2xl border border-[#6b9fff33] overflow-hidden"
            style={{background: 'linear-gradient(135deg, #0d0d1a 0%, #080810 100%)'}}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#6b9fff22]">
              <span className="font-display text-xs text-[#6b9fff] tracking-widest">HISTORY</span>
              <button onClick={async () => {
                try { await axios.delete('/api/calculations'); fetchHistory() } catch {}
              }} className="text-[#ff6b6b] text-xs hover:text-[#ff4444]">CLEAR</button>
            </div>
            <div className="max-h-48 overflow-y-auto">
              {history.length === 0 ? (
                <p className="text-[#ffffff33] text-xs text-center py-6">No calculations yet</p>
              ) : history.slice(0,10).map((h, i) => (
                <div key={i} className="history-item px-4 py-2 border-b border-[#ffffff05]">
                  <p className="text-[#ffffff55] text-xs">{h.expression}</p>
                  <p className="text-[#6b9fff] text-sm font-bold">= {h.result}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
