
import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState(500000)
  const [interest, setInterest] = useState(8.5)
  const [tenure, setTenure] = useState(5)

  return (
    <main className="app">
      <header className="header">
        <h1>Loan EMI Calculator</h1>
        <p>Plan your loan repayments with confidence.</p>
      </header>

      <section className="calculator">
        <div className="form-section">
          <h2>Loan Details</h2>

          <div className="field">
            <label htmlFor="amount">Loan Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="interest">Annual Interest Rate (%)</label>
            <input
              id="interest"
              type="number"
              min="0"
              step="0.1"
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              step="1"
              value={tenure}
              onChange={(event) => setTenure(event.target.value)}
            />
          </div>

          <button type="button">Calculate EMI</button>
        </div>

        <div className="results-section">
          <h2>Your Results</h2>

          <div className="result-card">
            <p>Monthly EMI</p>
            <h3>₹0</h3>
          </div>

          <div className="result-row">
            <span>Total Interest</span>
            <strong>₹0</strong>
          </div>

          <div className="result-row">
            <span>Total Repayment</span>
            <strong>₹0</strong>
          </div>
        </div>
      </section>

      <footer>
        <p>Estimates are for planning purposes only.</p>
      </footer>
    </main>
  )
}

export default App
