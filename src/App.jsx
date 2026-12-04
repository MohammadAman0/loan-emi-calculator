import { useState, useEffect } from 'react';
import './App.css';
function App() {

  const [amount, setAmount] = useState('');
  const [interest, setInterest] = useState('');
  const [tenure, setTenure] = useState('');
const [result, setResult] = useState(null);
const [error, setError] = useState('');
const [history, setHistory] = useState(() => {
  try {
    const saved = JSON.parse(
      localStorage.getItem('emiHistory') || '[]'
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  try {
    localStorage.setItem(
      'emiHistory',
      JSON.stringify(history)
    );
  } catch {
    // Calculator remains usable if storage is unavailable.
  }
}, [history]);

function clearHistory() {
  setHistory([]);
}
function resetCalculator() {
  setAmount('');
  setInterest('');
  setTenure('');
  setResult(null);
  setError('');
}

function calculateEMI() {
  setError('');
  setResult(null);
  

  const principal = Number(amount);
  const annualRate = Number(interest);
  const months = Number(tenure) * 12;

  if (
    amount.trim() === '' ||
    interest.trim() === '' ||
    tenure.trim() === '' ||
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(months) ||
    principal <= 0 ||
    annualRate < 0 ||
    months <= 0 ||
    !Number.isInteger(months)
  ) {
    setError('Please enter valid loan details.');
    return;
  }

  const rate = annualRate / 12 / 100;

  let emi;

  if (rate === 0) {
    emi = principal / months;
  } else {
    emi = principal * rate /
      (1 - Math.pow(1 + rate, -months));
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  if (!Number.isFinite(totalPayment)) {
    setError('Loan values are too large.');
    return;
  }
const calculation = {
  emi: emi.toFixed(2),
  totalInterest: totalInterest.toFixed(2),
  totalPayment: totalPayment.toFixed(2)
};

setResult(calculation);

const newHistory = {
  id: crypto.randomUUID(),
  amount: principal,
  interest: annualRate,
  tenure: Number(tenure),
  emi: calculation.emi,
  totalInterest: calculation.totalInterest,
  totalPayment: calculation.totalPayment,
  date: new Date().toLocaleString('en-IN')
};

setHistory(previousHistory =>
  [newHistory, ...previousHistory].slice(0, 10)
);

}
  return (
    <div className="calculator">

      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan repayment</p>

      <div>
        <label htmlFor="amount">Loan Amount (₹)</label>
        <input
          id="amount"
          type="number"
          placeholder="Enter loan amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="interest">Annual Interest Rate (%)</label>
        <input
          id="interest"
          type="number"
          placeholder="Enter interest rate"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="tenure">Loan Tenure (Years)</label>
        <input
          id="tenure"
          type="number"
          placeholder="Enter loan tenure"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
        />
      </div>

      <button onClick={calculateEMI}>
  Calculate EMI
</button>
<button
  className="reset-btn"
  onClick={resetCalculator}
>
  Reset Calculator
</button>
{error && (
  <div className="error">
    {error}
  </div>
)}

{result && (
  <div className="result">

    <h2>Loan Summary</h2>

    <div className="result-item">
      <span>Monthly EMI</span>
      <strong>₹{result.emi}</strong>
    </div>

    <div className="result-item">
      <span>Total Interest</span>
      <strong>₹{result.totalInterest}</strong>
    </div>

    <div className="result-item">
      <span>Total Payment</span>
      <strong>₹{result.totalPayment}</strong>
    </div>

  </div>
)}
<section className="history">

  <div className="history-header">
    <h2>Calculation History</h2>

    {history.length > 0 && (
      <button
        className="clear-history"
        onClick={clearHistory}
      >
        Clear History
      </button>
    )}
  </div>

  {history.length === 0 ? (
    <p className="empty-history">
      No calculations yet.
    </p>
  ) : (
    history.map((item) => (
      <div className="history-card" key={item.id}>

        <div className="history-date">
          {item.date}
        </div>

        <div className="history-row">
          <span>Loan Amount</span>
          <strong>
            ₹{item.amount.toLocaleString('en-IN')}
          </strong>
        </div>

        <div className="history-row">
          <span>Interest Rate</span>
          <strong>{item.interest}%</strong>
        </div>

        <div className="history-row">
          <span>Loan Tenure</span>
          <strong>{item.tenure} Years</strong>
        </div>

        <div className="history-row">
          <span>Total Interest</span>
          <strong>
            ₹{Number(item.totalInterest).toLocaleString(
              'en-IN',
              { minimumFractionDigits: 2 }
            )}
          </strong>
        </div>

        <div className="history-emi">
          <span>Monthly EMI</span>
          <strong>
            ₹{Number(item.emi).toLocaleString(
              'en-IN',
              { minimumFractionDigits: 2 }
            )}
          </strong>
        </div>

      </div>
    ))
  )}

</section>
    </div>
  );
}

export default App;