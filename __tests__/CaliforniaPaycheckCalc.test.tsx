import { render, screen, fireEvent } from '@testing-library/react'
import CaliforniaPaycheckCalc from '@/components/CaliforniaPaycheckCalc'

describe('CaliforniaPaycheckCalc', () => {
  it('renders heading', () => {
    render(<CaliforniaPaycheckCalc />)
    expect(screen.getByText('California Paycheck Calculator')).toBeInTheDocument()
  })

  it('defaults: $75,000 single in CA = $4,836/month, CA tax $2,665', () => {
    render(<CaliforniaPaycheckCalc />)
    expect(screen.getByText('$4,836')).toBeInTheDocument()
    expect(screen.getAllByText('$58,027').length).toBeGreaterThan(0)
    expect(screen.getByText('$2,665')).toBeInTheDocument()
  })

  it('shows placeholder when salary is 0', () => {
    render(<CaliforniaPaycheckCalc />)
    fireEvent.change(screen.getByLabelText(/annual salary/i), { target: { value: '0' } })
    expect(screen.getByText(/calculate your california paycheck/i)).toBeInTheDocument()
  })
})
