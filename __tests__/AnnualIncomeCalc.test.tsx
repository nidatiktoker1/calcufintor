import { render, screen, fireEvent } from '@testing-library/react'
import AnnualIncomeCalc from '@/components/AnnualIncomeCalc'

describe('AnnualIncomeCalc', () => {
  it('renders heading', () => {
    render(<AnnualIncomeCalc />)
    expect(screen.getByText('Annual Income Calculator')).toBeInTheDocument()
  })

  it('defaults: $25/hr, 40h, 52w = $52,000/year, $4,333/month', () => {
    render(<AnnualIncomeCalc />)
    expect(screen.getByText('$52,000')).toBeInTheDocument()
    expect(screen.getByText(/\$4,333 per month/)).toBeInTheDocument()
    expect(screen.getByText('$2,000')).toBeInTheDocument()
    expect(screen.getByText('$1,000')).toBeInTheDocument()
  })

  it('$20/hr full-time = $41,600', () => {
    render(<AnnualIncomeCalc />)
    fireEvent.change(screen.getByLabelText(/hourly wage/i), { target: { value: '20' } })
    expect(screen.getByText('$41,600')).toBeInTheDocument()
  })

  it('shows placeholder when wage is 0', () => {
    render(<AnnualIncomeCalc />)
    fireEvent.change(screen.getByLabelText(/hourly wage/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your hourly wage/i)).toBeInTheDocument()
  })
})
