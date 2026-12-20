import { render, screen, fireEvent } from '@testing-library/react'
import GoldCalc from '@/components/GoldCalc'

describe('GoldCalc', () => {
  it('renders heading', () => {
    render(<GoldCalc />)
    expect(screen.getByText('Gold Calculator')).toBeInTheDocument()
  })

  it('defaults: 10g 18K at $2,650 spot = $639 melt value', () => {
    render(<GoldCalc />)
    expect(screen.getByText('$639')).toBeInTheDocument()
    expect(screen.getByText('75.0%')).toBeInTheDocument()
  })

  it('1 troy oz 24K equals spot price', () => {
    render(<GoldCalc />)
    fireEvent.change(screen.getByLabelText(/weight/i), { target: { value: '1' } })
    fireEvent.change(screen.getByLabelText(/unit/i), { target: { value: 'ozt' } })
    fireEvent.change(screen.getByLabelText(/karat/i), { target: { value: '24' } })
    expect(screen.getByText('$2,650')).toBeInTheDocument()
  })

  it('shows placeholder when weight is 0', () => {
    render(<GoldCalc />)
    fireEvent.change(screen.getByLabelText(/weight/i), { target: { value: '0' } })
    expect(screen.getByText(/enter weight/i)).toBeInTheDocument()
  })
})
