'use client'
import { useState, useEffect } from 'react'

export default function Home() {
  const [rsi, setRsi] = useState(50)
  const [signal, setSignal] = useState('WAIT')
  
  useEffect(() => {
    const interval = setInterval(() => {
      const newRsi = Math.floor(Math.random() * 100)
      setRsi(newRsi)
      setSignal(newRsi < 30 ? 'BUY' : newRsi > 70 ? 'SELL' : 'WAIT')
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{padding: '20px', fontFamily: 'Arial', textAlign: 'center'}}>
      <h1>V100 RSI Signals Dashboard</h1>
      <div style={{fontSize: '48px', margin: '20px'}}>RSI: {rsi}</div>
      <div style={{fontSize: '32px', fontWeight: 'bold', color: signal === 'BUY' ? 'green' : signal === 'SELL' ? 'red' : 'orange'}}>
        Signal: {signal}
      </div>
      <p style={{marginTop: '40px', fontSize: '12px', color: '#666'}}>
        Educational Only. Not Financial Advice. Trading carries risk.
      </p>
    </div>
  )
}
