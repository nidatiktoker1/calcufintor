import { render, screen, fireEvent } from '@testing-library/react'
import SavingsBondCalc from '@/components/SavingsBondCalc'

describe('SavingsBondCalc', () => {
  it('renders heading', () => {
    render(<SavingsBondCalc />)
    expect(screen.getByText('Savings Bond Calculator')).toBeInTheDocument()
  })

  it('defaults: $10,000 I bond 5 years at 5.51% = $13,123', () => {
    render(<SavingsBondCalc />)
    expect(screen.getAllByText('$13,123').length).toBeGreaterThan(0)
    expect(screen.getByText(/bond value after 5 years/i)).toBeInTheDocument()
  })

  it('shows placeholder when amount is 0', () => {
    render(<SavingsBondCalc />)
    fireEvent.change(screen.getByLabelText(/bond amount/i), { target: { value: '0' } })
    expect(screen.getByText(/enter a bond amount/i)).toBeInTheDocument()
  })
})
