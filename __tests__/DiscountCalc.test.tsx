import { render, screen, fireEvent } from '@testing-library/react'
import DiscountCalc from '@/components/DiscountCalc'

describe('DiscountCalc', () => {
  it('renders heading', () => {
    render(<DiscountCalc />)
    expect(screen.getByText('Discount Calculator')).toBeInTheDocument()
  })

  it('defaults: $100 at 25% off = $75 sale, save $25', () => {
    render(<DiscountCalc />)
    expect(screen.getAllByText('$75').length).toBeGreaterThan(0)
    expect(screen.getByText(/you save \$25/i)).toBeInTheDocument()
  })

  it('8% tax on $75 sale price = $81 final', () => {
    render(<DiscountCalc />)
    fireEvent.change(screen.getByLabelText(/sales tax/i), { target: { value: '8' } })
    expect(screen.getByText('$81')).toBeInTheDocument()
  })

  it('shows placeholder when price is 0', () => {
    render(<DiscountCalc />)
    fireEvent.change(screen.getByLabelText(/original price/i), { target: { value: '0' } })
    expect(screen.getByText(/enter the original price/i)).toBeInTheDocument()
  })
})
