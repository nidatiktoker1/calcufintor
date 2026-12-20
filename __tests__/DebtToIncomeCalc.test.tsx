import { render, screen, fireEvent } from '@testing-library/react'
import DebtToIncomeCalc from '@/components/DebtToIncomeCalc'

describe('DebtToIncomeCalc', () => {
  it('renders heading', () => {
    render(<DebtToIncomeCalc />)
    expect(screen.getByText('Debt-to-Income Ratio Calculator')).toBeInTheDocument()
  })

  it('defaults: $6,000 income, $1,500 housing, $600 other = 35.0% back-end, 25.0% front-end', () => {
    render(<DebtToIncomeCalc />)
    expect(screen.getByText('35.0%')).toBeInTheDocument()
    expect(screen.getByText('25.0%')).toBeInTheDocument()
    expect(screen.getByText('$1,680')).toBeInTheDocument()
    expect(screen.getByText('$2,160')).toBeInTheDocument()
  })

  it('high DTI shows harder-approval verdict', () => {
    render(<DebtToIncomeCalc />)
    fireEvent.change(screen.getByLabelText(/gross monthly income/i), { target: { value: '5000' } })
    fireEvent.change(screen.getByLabelText(/housing payment/i), { target: { value: '1800' } })
    fireEvent.change(screen.getByLabelText(/other monthly debt/i), { target: { value: '700' } })
    expect(screen.getByText('50.0%')).toBeInTheDocument()
    expect(screen.getByText(/approval gets harder/i)).toBeInTheDocument()
  })

  it('shows placeholder when income is 0', () => {
    render(<DebtToIncomeCalc />)
    fireEvent.change(screen.getByLabelText(/gross monthly income/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your gross monthly income/i)).toBeInTheDocument()
  })
})
