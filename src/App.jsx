
import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [interest, setInterest] = useState('')
  const [tenure, setTenure] = useState('')

  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  function calculateEMI() {
    const principal = Number(amount)
    const annualRate = Number(interest)
    const years = Number(tenure)

    if (
      amount.trim() === '' ||
      interest.trim() === '' ||
      tenure.trim() === '' ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      setError(
        'Enter a loan amount greater than zero, a non-negative interest rate, and a tenure greater than zero.'
      )
      setResults(null)
      return
    }

    const months = years * 12

    if (!Number.isInteger(months)) {
      setError('Enter a loan tenure that results in a whole number of months.')
      setResults(null)
      return
    }

    const monthlyRate = annualRate / 12 / 100

    let emi

    if (monthlyRate === 0) {
      emi = principal / months
    } else {
      const factor = Math.pow(1 + monthlyRate, months)
      emi = (principal * monthlyRate * factor) / (factor - 1)
    }

    const totalRepayment = emi * months
    const totalInterest = totalRepayment - principal

    setResults({
      emi,
      totalInterest,
      totalRepayment,
    })
    setError('')
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value)
  }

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
              placeholder="Enter loan amount"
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
              placeholder="Enter interest rate (%)"
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="0.0833333333"
              step="any"
              placeholder="Enter tenure in years"
              value={tenure}
              onChange={(event) => setTenure(event.target.value)}
            />
          </div>

          <button type="button" onClick={calculateEMI}>
            Calculate EMI
          </button>

          {error && <p className="error-message">{error}</p>}
        </div>

        <div className="results-section">
          <h2>Your Results</h2>

          <div className="result-card">
            <p>Monthly EMI</p>
            <h3>{results ? formatCurrency(results.emi) : '₹0.00'}</h3>
          </div>

          <div className="result-row">
            <span>Total Interest</span>
            <strong>
              {results ? formatCurrency(results.totalInterest) : '₹0.00'}
            </strong>
          </div>

          <div className="result-row">
            <span>Total Repayment</span>
            <strong>
              {results ? formatCurrency(results.totalRepayment) : '₹0.00'}
            </strong>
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
