import { render, screen, fireEvent } from '@testing-library/react'
import CreditCardPayoffCalc from '@/components/CreditCardPayoffCalc'

describe('CreditCardPayoffCalc', () => {
  it('renders heading', () => {
    render(<CreditCardPayoffCalc />)
    expect(screen.getByText('Credit Card Payoff Calculator')).toBeInTheDocument()
  })

  it('defaults: $5,000 at 24% APR, $200/month = 36 months, $2,001 interest', () => {
    render(<CreditCardPayoffCalc />)
    expect(screen.getByText('3 years')).toBeInTheDocument()
    expect(screen.getByText('$2,001')).toBeInTheDocument()
    expect(screen.getByText('$7,001')).toBeInTheDocument()
  })

  it('$300/month clears in 21 months with $1,143 interest', () => {
    render(<CreditCardPayoffCalc />)
    fireEvent.change(screen.getByLabelText(/monthly payment/i), { target: { value: '300' } })
    expect(screen.getByText('1 year 9 months')).toBeInTheDocument()
    expect(screen.getByText('$1,143')).toBeInTheDocument()
  })

  it('warns when payment does not cover monthly interest', () => {
    render(<CreditCardPayoffCalc />)
    fireEvent.change(screen.getByLabelText(/monthly payment/i), { target: { value: '100' } })
    expect(screen.getByText(/never clears the balance/i)).toBeInTheDocument()
  })

  it('shows placeholder when balance is 0', () => {
    render(<CreditCardPayoffCalc />)
    fireEvent.change(screen.getByLabelText(/card balance/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your balance/i)).toBeInTheDocument()
  })
})
