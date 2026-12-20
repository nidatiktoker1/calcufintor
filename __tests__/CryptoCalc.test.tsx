import { render, screen, fireEvent } from '@testing-library/react'
import CryptoCalc from '@/components/CryptoCalc'

describe('CryptoCalc', () => {
  it('renders heading', () => {
    render(<CryptoCalc />)
    expect(screen.getByText('Crypto Calculator')).toBeInTheDocument()
  })

  it('defaults: 2 coins $1,000 to $1,500 = $3,000 value, +50%', () => {
    render(<CryptoCalc />)
    expect(screen.getByText('$3,000')).toBeInTheDocument()
    expect(screen.getByText(/50\.0% return/i)).toBeInTheDocument()
  })

  it('shows placeholder when coins is 0', () => {
    render(<CryptoCalc />)
    fireEvent.change(screen.getByLabelText(/coins you own/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your coins/i)).toBeInTheDocument()
  })
})
