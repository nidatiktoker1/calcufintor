import { render, screen, fireEvent } from '@testing-library/react'
import EbayFeeCalc from '@/components/EbayFeeCalc'

describe('EbayFeeCalc', () => {
  it('renders heading', () => {
    render(<EbayFeeCalc />)
    expect(screen.getByText('eBay Fee Calculator')).toBeInTheDocument()
  })

  it('defaults: $100 item, $40 cost = $14 fees, $86 payout, $46 profit', () => {
    render(<EbayFeeCalc />)
    expect(screen.getByText('$46')).toBeInTheDocument()
    expect(screen.getByText(/\$86 payout/i)).toBeInTheDocument()
    expect(screen.getAllByText('$14').length).toBeGreaterThan(0)
  })

  it('shows placeholder when price is 0', () => {
    render(<EbayFeeCalc />)
    fireEvent.change(screen.getByLabelText(/item price/i), { target: { value: '0' } })
    expect(screen.getByText(/enter an item price/i)).toBeInTheDocument()
  })
})
