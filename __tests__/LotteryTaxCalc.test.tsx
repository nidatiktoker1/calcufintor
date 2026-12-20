import { render, screen, fireEvent } from '@testing-library/react'
import LotteryTaxCalc from '@/components/LotteryTaxCalc'

describe('LotteryTaxCalc', () => {
  it('renders heading', () => {
    render(<LotteryTaxCalc />)
    expect(screen.getByText('Lottery Tax Calculator')).toBeInTheDocument()
  })

  it('defaults: $100K win, $50K other, 5% state = $74,086 kept', () => {
    render(<LotteryTaxCalc />)
    expect(screen.getByText('$74,086')).toBeInTheDocument()
    expect(screen.getByText(/you keep after tax/i)).toBeInTheDocument()
  })

  it('shows placeholder when winnings is 0', () => {
    render(<LotteryTaxCalc />)
    fireEvent.change(screen.getByLabelText(/lottery winnings/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your lottery winnings/i)).toBeInTheDocument()
  })
})
