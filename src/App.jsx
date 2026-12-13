
import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [interest, setInterest] = useState('')
  const [tenure, setTenure] = useState('')
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  const sliderAmount = Number(amount) || 500000
  const sliderInterest = interest === '' ? 8.5 : Number(interest)
  const sliderTenure = tenure === '' ? 5 : Number(tenure)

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
      setError('Enter a tenure that results in a whole number of months.')
      setResults(null)
      return
    }

    const monthlyRate = annualRate / 1200
    let emi

    if (monthlyRate === 0) {
      emi = principal / months
    } else {
      const factor = Math.pow(1 + monthlyRate, months)
      emi = (principal * monthlyRate * factor) / (factor - 1)
    }

    const totalRepayment = emi * months

    setResults({
      emi,
      totalInterest: totalRepayment - principal,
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

  function updateField(setter, value) {
    setter(value)
    setResults(null)
    setError('')
  }

  return (
    <main className="app">
      <header className="hero">
        <div className="hero-icon">₹</div>
        <div className="hero-copy">
          <h1>Loan EMI Calculator</h1>
          <p>Plan your loan repayments with confidence.</p>
        </div>
        <div className="hero-tagline">
          Dream Bigger.
          <br />
          Plan Better.
        </div>
      </header>

      <section className="calculator">
        <div className="form-section">
          <h2><span className="section-icon">▦</span> Loan Details</h2>

          <div className="field">
            <label htmlFor="amount">Loan Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              max="50000000"
              placeholder="Enter loan amount"
              value={amount}
              onChange={(e) => updateField(setAmount, e.target.value)}
            />
            <div className="slider-heading">
              <span>₹1 lakh</span>
              <strong>{formatCurrency(sliderAmount)}</strong>
              <span>₹5 crore</span>
            </div>
            <input
              className="range-slider"
              aria-label="Adjust loan amount"
              type="range"
              min="100000"
              max="50000000"
              step="50000"
              value={sliderAmount}
              onChange={(e) => updateField(setAmount, e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="interest">Annual Interest Rate (%)</label>
            <input
              id="interest"
              type="number"
              min="0"
              max="50"
              step="0.1"
              placeholder="Enter interest rate (%)"
              value={interest}
              onChange={(e) => updateField(setInterest, e.target.value)}
            />
            <div className="slider-heading">
              <span>0%</span>
              <strong>{sliderInterest}%</strong>
              <span>20%</span>
            </div>
            <input
              className="range-slider"
              aria-label="Adjust interest rate"
              type="range"
              min="0"
              max="20"
              step="0.1"
              value={Math.min(20, Math.max(0, sliderInterest))}
              onChange={(e) => updateField(setInterest, e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="0.0833333333"
              max="30"
              step="any"
              placeholder="Enter tenure in years"
              value={tenure}
              onChange={(e) => updateField(setTenure, e.target.value)}
            />
            <div className="slider-heading">
              <span>1 year</span>
              <strong>{sliderTenure} {sliderTenure === 1 ? 'year' : 'years'}</strong>
              <span>30 years</span>
            </div>
            <input
              className="range-slider"
              aria-label="Adjust loan tenure"
              type="range"
              min="1"
              max="30"
              step="1"
              value={Math.min(30, Math.max(1, sliderTenure))}
              onChange={(e) => updateField(setTenure, e.target.value)}
            />
          </div>

          <button className="calculate-button" type="button" onClick={calculateEMI}>
            Calculate EMI
          </button>

          {error && <p className="error-message" role="alert">{error}</p>}
        </div>

        <div className="results-section">
          <h2><span className="section-icon">▥</span> Your Results</h2>

          <div className="emi-highlight">
            <p>Monthly EMI</p>
            <h3>{results ? formatCurrency(results.emi) : '₹0.00'}</h3>
            <span>Estimated monthly payment</span>
          </div>

          <div className="result-row">
            <span className="result-icon interest-icon">₹</span>
            <div className="result-detail">
              <span>Total Interest</span>
              <strong>
                {results ? formatCurrency(results.totalInterest) : '₹0.00'}
              </strong>
            </div>
          </div>

          <div className="result-row">
            <span className="result-icon repayment-icon">✓</span>
            <div className="result-detail">
              <span>Total Repayment</span>
              <strong>
                {results ? formatCurrency(results.totalRepayment) : '₹0.00'}
              </strong>
            </div>
          </div>

          <div className="result-tip">
            <span>✓</span>
            <p>
              {results
                ? 'Your estimate is ready. Adjust the loan details to compare different repayment options.'
                : 'Enter your loan details or use the sliders, then select Calculate EMI to see your estimate.'}
            </p>
          </div>
        </div>
      </section>

      <footer className="feature-footer">
        <span>✓ Secure planning</span>
        <span>↗ Quick and easy</span>
        <span>☺ Smarter financial planning</span>
      </footer>

      <p className="disclaimer">
        Estimates are for planning purposes only. Actual loan terms may vary.
      </p>
    </main>
  )
}

export default App
