# Loan EMI Calculator - Manual Test Cases

## Testing Scope

- Functional Testing
- UI Testing
- Positive Testing
- Negative Testing
- Boundary Value Testing
- Responsive Testing
- Local Storage Testing

| ID | Scenario | Expected Result | Status |
|---|---|---|---|
| TC01 | Valid loan details | Correct EMI | Not Run |
| TC02 | Empty inputs | Error message | Not Run |
| TC03 | Negative amount | Error message | Not Run |
| TC04 | Zero amount | Error message | Not Run |
| TC05 | Zero interest | Correct EMI | Not Run |
| TC06 | Negative interest | Error message | Not Run |
| TC07 | Zero tenure | Error message | Not Run |
| TC08 | Reset calculator | Clear inputs | Not Run |
| TC09 | Calculate EMI | History saved | Not Run |
| TC10 | Refresh page | History retained | Not Run |
| TC11 | Clear history | History removed | Not Run |
| TC12 | Mobile view | Responsive UI | Not Run |