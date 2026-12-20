import { render, screen, fireEvent } from '@testing-library/react'
import BitcoinCalc from '@/components/BitcoinCalc'

describe('BitcoinCalc', () => {
  it('renders heading', () => {
    render(<BitcoinCalc />)
    expect(screen.getByText('Bitcoin Calculator')).toBeInTheDocument()
  })

  it('defaults: 0.5 BTC at $100,000 = $50,000', () => {
    render(<BitcoinCalc />)
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    expect(screen.getByText(/value of 0.5 btc/i)).toBeInTheDocument()
  })

  it('shows placeholder when amount is 0', () => {
    render(<BitcoinCalc />)
    fireEvent.change(screen.getByLabelText(/bitcoin amount/i), { target: { value: '0' } })
    expect(screen.getByText(/enter a bitcoin amount/i)).toBeInTheDocument()
  })
})
