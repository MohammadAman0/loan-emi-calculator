# Loan EMI Calculator

A responsive Loan EMI Calculator developed
using React.js and Vite for calculating
monthly loan repayments.

## Features

- Loan amount input
- Annual interest rate input
- Loan tenure input
- Monthly EMI calculation
- Total interest calculation
- Total repayment calculation
- Input validation and error handling
- Zero interest rate support
- Reset calculator
- Calculation history
- Clear history functionality
- Browser localStorage support
- Responsive user interface

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Browser Local Storage

## EMI Formula

EMI = P * r / (1 - (1 + r)^(-n))

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Total number of monthly installments

For zero interest:

EMI = P / n

## How to Run

1. Download or clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the localhost URL in your browser.

## Testing

The test scenarios cover functional testing,
input validation, boundary values, calculation
accuracy, history persistence and responsive
design.

## Privacy

Calculation history is stored locally in
the user's browser. No backend or database
is required.

## Disclaimer

The calculated EMI is an estimate.
Actual lender charges may vary.