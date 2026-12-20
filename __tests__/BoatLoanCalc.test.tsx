import { render, screen, fireEvent } from '@testing-library/react'
import BoatLoanCalc from '@/components/BoatLoanCalc'

describe('BoatLoanCalc', () => {
  it('renders heading', () => {
    render(<BoatLoanCalc />)
    expect(screen.getByText('Boat Loan Calculator')).toBeInTheDocument()
  })

  it('defaults: $60k boat, $10k down, 8.5% APR, 10 years = $620/month', () => {
    render(<BoatLoanCalc />)
    expect(screen.getByText('$620')).toBeInTheDocument()
    expect(screen.getByText('$24,391')).toBeInTheDocument()
    expect(screen.getByText('$84,391')).toBeInTheDocument()
  })

  it('15-year term lowers payment to $492 but raises interest', () => {
    render(<BoatLoanCalc />)
    fireEvent.change(screen.getByLabelText(/loan term/i), { target: { value: '15' } })
    expect(screen.getByText('$492')).toBeInTheDocument()
    expect(screen.getByText('$38,627')).toBeInTheDocument()
  })

  it('zero APR splits principal evenly', () => {
    render(<BoatLoanCalc />)
    fireEvent.change(screen.getByLabelText(/interest rate/i), { target: { value: '0' } })
    // 50,000 / 120 = 416.67 -> $417
    expect(screen.getByText('$417')).toBeInTheDocument()
  })

  it('shows placeholder when price is 0', () => {
    render(<BoatLoanCalc />)
    fireEvent.change(screen.getByLabelText(/boat price/i), { target: { value: '0' } })
    expect(screen.getByText(/enter the boat price/i)).toBeInTheDocument()
  })
})
