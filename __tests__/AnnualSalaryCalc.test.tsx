import { render, screen, fireEvent } from '@testing-library/react'
import AnnualSalaryCalc from '@/components/AnnualSalaryCalc'

describe('AnnualSalaryCalc', () => {
  it('renders heading', () => {
    render(<AnnualSalaryCalc />)
    expect(screen.getByText('Annual Salary Calculator')).toBeInTheDocument()
  })

  it('defaults: $2,500 biweekly = $65,000 annual', () => {
    render(<AnnualSalaryCalc />)
    expect(screen.getByText('$65,000')).toBeInTheDocument()
    expect(screen.getAllByText(/annual salary/i).length).toBeGreaterThan(0)
  })

  it('shows placeholder when amount is 0', () => {
    render(<AnnualSalaryCalc />)
    fireEvent.change(screen.getByLabelText(/pay amount/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your pay amount/i)).toBeInTheDocument()
  })
})
