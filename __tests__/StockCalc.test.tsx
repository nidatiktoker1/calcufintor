import { render, screen, fireEvent } from '@testing-library/react'
import StockCalc from '@/components/StockCalc'

describe('StockCalc', () => {
  it('renders heading', () => {
    render(<StockCalc />)
    expect(screen.getByText('Stock Calculator')).toBeInTheDocument()
  })

  it('defaults: 100 shares $50 to $65 = $1,500 profit, 30.0% return', () => {
    render(<StockCalc />)
    expect(screen.getByText('$1,500')).toBeInTheDocument()
    expect(screen.getByText(/30\.0% return/i)).toBeInTheDocument()
  })

  it('shows placeholder when shares is 0', () => {
    render(<StockCalc />)
    fireEvent.change(screen.getByLabelText(/number of shares/i), { target: { value: '0' } })
    expect(screen.getByText(/enter shares/i)).toBeInTheDocument()
  })
})
