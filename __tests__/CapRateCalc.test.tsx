import { render, screen, fireEvent } from '@testing-library/react'
import CapRateCalc from '@/components/CapRateCalc'

describe('CapRateCalc', () => {
  it('renders heading', () => {
    render(<CapRateCalc />)
    expect(screen.getByText('Cap Rate Calculator')).toBeInTheDocument()
  })

  it('defaults: $400k price, $36k rent, 5% vacancy, $9k expenses = 6.30% cap rate', () => {
    render(<CapRateCalc />)
    // NOI = 36,000 x 0.95 - 9,000 = 25,200; 25,200 / 400,000 = 6.30%
    expect(screen.getByText('6.30%')).toBeInTheDocument()
    expect(screen.getByText('$25,200')).toBeInTheDocument()
    expect(screen.getByText('$2,100')).toBeInTheDocument()
  })

  it('gross rental yield ignores vacancy and expenses: 9.00% at defaults', () => {
    render(<CapRateCalc />)
    expect(screen.getByText('9.00%')).toBeInTheDocument()
    expect(screen.getByText('Gross Rental Yield')).toBeInTheDocument()
  })

  it('no vacancy, no expenses: cap rate equals gross yield', () => {
    render(<CapRateCalc />)
    fireEvent.change(screen.getByLabelText(/vacancy rate/i), { target: { value: '0' } })
    fireEvent.change(screen.getByLabelText(/operating expenses/i), { target: { value: '0' } })
    expect(screen.getAllByText('9.00%').length).toBe(2)
  })

  it('shows placeholder when price is 0', () => {
    render(<CapRateCalc />)
    fireEvent.change(screen.getByLabelText(/property price/i), { target: { value: '0' } })
    expect(screen.getByText(/enter the property price/i)).toBeInTheDocument()
  })
})
