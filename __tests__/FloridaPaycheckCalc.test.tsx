import { render, screen, fireEvent } from '@testing-library/react'
import FloridaPaycheckCalc from '@/components/FloridaPaycheckCalc'

describe('FloridaPaycheckCalc', () => {
  it('renders heading', () => {
    render(<FloridaPaycheckCalc />)
    expect(screen.getByText('Florida Paycheck Calculator')).toBeInTheDocument()
  })

  it('defaults: $75,000 single in Florida = $5,133/month, state tax $0', () => {
    render(<FloridaPaycheckCalc />)
    expect(screen.getByText('$5,133')).toBeInTheDocument()
    expect(screen.getAllByText('$61,592').length).toBeGreaterThan(0)
    expect(screen.getByText('$0')).toBeInTheDocument()
  })

  it('shows placeholder when salary is 0', () => {
    render(<FloridaPaycheckCalc />)
    fireEvent.change(screen.getByLabelText(/annual salary/i), { target: { value: '0' } })
    expect(screen.getByText(/calculate your florida paycheck/i)).toBeInTheDocument()
  })
})
