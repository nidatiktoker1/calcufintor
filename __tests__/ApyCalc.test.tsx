import { render, screen, fireEvent } from '@testing-library/react'
import ApyCalc from '@/components/ApyCalc'

describe('ApyCalc', () => {
  it('renders heading', () => {
    render(<ApyCalc />)
    expect(screen.getByText('APY Calculator')).toBeInTheDocument()
  })

  it('defaults: 4.5% monthly = 4.59% APY, $459 interest on $10,000 in 1 year', () => {
    render(<ApyCalc />)
    expect(screen.getByText('4.59%')).toBeInTheDocument()
    expect(screen.getByText('$459')).toBeInTheDocument()
    expect(screen.getByText('$10,459')).toBeInTheDocument()
  })

  it('annual compounding: APY equals the rate', () => {
    render(<ApyCalc />)
    fireEvent.change(screen.getByLabelText(/compounding frequency/i), { target: { value: '1' } })
    expect(screen.getByText('4.50%')).toBeInTheDocument()
  })

  it('5 years at defaults grows $10,000 to $12,518', () => {
    render(<ApyCalc />)
    fireEvent.change(screen.getByLabelText(/^years$/i), { target: { value: '5' } })
    expect(screen.getByText('$12,518')).toBeInTheDocument()
  })

  it('shows placeholder when rate is 0', () => {
    render(<ApyCalc />)
    fireEvent.change(screen.getByLabelText(/interest rate/i), { target: { value: '0' } })
    expect(screen.getByText(/enter an interest rate/i)).toBeInTheDocument()
  })
})
