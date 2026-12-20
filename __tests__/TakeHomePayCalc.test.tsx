import { render, screen, fireEvent } from '@testing-library/react'
import TakeHomePayCalc from '@/components/TakeHomePayCalc'

describe('TakeHomePayCalc', () => {
  it('renders heading', () => {
    render(<TakeHomePayCalc />)
    expect(screen.getByText('Take Home Pay Calculator')).toBeInTheDocument()
  })

  it('defaults: $75,000 single, no state tax = $5,133/month, $61,592/year', () => {
    render(<TakeHomePayCalc />)
    expect(screen.getByText('$5,133')).toBeInTheDocument()
    expect(screen.getAllByText('$61,592').length).toBeGreaterThan(0)
    expect(screen.getByText('$7,670')).toBeInTheDocument()
    expect(screen.getByText('$2,369')).toBeInTheDocument()
  })

  it('5% state tax reduces net by $3,750/year', () => {
    render(<TakeHomePayCalc />)
    fireEvent.change(screen.getByLabelText(/state tax rate/i), { target: { value: '5' } })
    expect(screen.getByText('$3,750')).toBeInTheDocument()
    expect(screen.getAllByText('$57,842').length).toBeGreaterThan(0)
  })

  it('shows placeholder when salary is 0', () => {
    render(<TakeHomePayCalc />)
    fireEvent.change(screen.getByLabelText(/annual salary/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your annual salary/i)).toBeInTheDocument()
  })
})
