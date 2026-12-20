import { render, screen, fireEvent } from '@testing-library/react'
import LotteryCalc from '@/components/LotteryCalc'

describe('LotteryCalc', () => {
  it('renders heading', () => {
    render(<LotteryCalc />)
    expect(screen.getByText('Lottery Calculator')).toBeInTheDocument()
  })

  it('defaults: $100M jackpot, 47% lump = $35,720,000 after federal withholding', () => {
    render(<LotteryCalc />)
    expect(screen.getAllByText('$35,720,000').length).toBeGreaterThan(0)
    expect(screen.getByText('$11,280,000')).toBeInTheDocument()
  })

  it('shows placeholder when jackpot is 0', () => {
    render(<LotteryCalc />)
    fireEvent.change(screen.getByLabelText(/^jackpot/i), { target: { value: '0' } })
    expect(screen.getByText(/enter a jackpot/i)).toBeInTheDocument()
  })
})
