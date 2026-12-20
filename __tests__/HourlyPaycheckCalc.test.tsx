import { render, screen, fireEvent } from '@testing-library/react'
import HourlyPaycheckCalc from '@/components/HourlyPaycheckCalc'

describe('HourlyPaycheckCalc', () => {
  it('renders heading', () => {
    render(<HourlyPaycheckCalc />)
    expect(screen.getByText('Hourly Paycheck Calculator')).toBeInTheDocument()
  })

  it('defaults: $25/hr 40 + 5 overtime = $1,188 weekly gross', () => {
    render(<HourlyPaycheckCalc />)
    expect(screen.getByText('$1,188')).toBeInTheDocument()
    expect(screen.getByText(/weekly gross pay/i)).toBeInTheDocument()
  })

  it('shows placeholder when wage is 0', () => {
    render(<HourlyPaycheckCalc />)
    fireEvent.change(screen.getByLabelText(/hourly wage/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your hourly wage/i)).toBeInTheDocument()
  })
})
