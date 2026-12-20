import { render, screen, fireEvent } from '@testing-library/react'
import GasCalc from '@/components/GasCalc'

describe('GasCalc', () => {
  it('renders heading', () => {
    render(<GasCalc />)
    expect(screen.getByText('Gas Calculator')).toBeInTheDocument()
  })

  it('defaults: 300 miles, 30 MPG, $3.50 = $35, 10.0 gallons', () => {
    render(<GasCalc />)
    expect(screen.getByText('$35')).toBeInTheDocument()
    expect(screen.getByText('10.0')).toBeInTheDocument()
    expect(screen.getByText('$0.12')).toBeInTheDocument()
  })

  it('round trip doubles cost', () => {
    render(<GasCalc />)
    fireEvent.click(screen.getByLabelText(/round trip/i))
    expect(screen.getByText('$70')).toBeInTheDocument()
    expect(screen.getByText('20.0')).toBeInTheDocument()
  })

  it('shows placeholder when distance is 0', () => {
    render(<GasCalc />)
    fireEvent.change(screen.getByLabelText(/trip distance/i), { target: { value: '0' } })
    expect(screen.getByText(/enter distance/i)).toBeInTheDocument()
  })
})
