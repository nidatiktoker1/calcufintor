import { render, screen, fireEvent } from '@testing-library/react'
import IncomeCalc from '@/components/IncomeCalc'

describe('IncomeCalc', () => {
  it('renders heading', () => {
    render(<IncomeCalc />)
    expect(screen.getByText('Income Calculator')).toBeInTheDocument()
  })

  it('defaults: $60,000 salary + $12,000 side = $72,000 total, $6,000/month', () => {
    render(<IncomeCalc />)
    expect(screen.getByText('$72,000')).toBeInTheDocument()
    expect(screen.getByText(/\$6,000 per month/i)).toBeInTheDocument()
  })

  it('shows placeholder when all income is 0', () => {
    render(<IncomeCalc />)
    fireEvent.change(screen.getByLabelText(/job salary/i), { target: { value: '0' } })
    fireEvent.change(screen.getByLabelText(/side income/i), { target: { value: '0' } })
    expect(screen.getByText(/enter at least one income/i)).toBeInTheDocument()
  })
})
