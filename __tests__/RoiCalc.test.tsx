import { render, screen, fireEvent } from '@testing-library/react'
import RoiCalc from '@/components/RoiCalc'

describe('RoiCalc', () => {
  it('renders heading', () => {
    render(<RoiCalc />)
    expect(screen.getByText('ROI Calculator')).toBeInTheDocument()
  })

  it('defaults: $10,000 to $15,000 over 3 years = 50% ROI, $5,000 profit, 14.5% annualized, 1.50x', () => {
    render(<RoiCalc />)
    expect(screen.getByText('50.0%')).toBeInTheDocument()
    expect(screen.getByText('$5,000')).toBeInTheDocument()
    expect(screen.getByText('14.5%')).toBeInTheDocument()
    expect(screen.getByText('1.50x')).toBeInTheDocument()
  })

  it('includes additional costs: $500 fees on $10,000 to $15,000 = 42.9% ROI', () => {
    render(<RoiCalc />)
    fireEvent.change(screen.getByLabelText(/additional costs/i), { target: { value: '500' } })
    // profit 15,000 - 10,500 = 4,500; 4,500 / 10,500 = 42.857%
    expect(screen.getByText('42.9%')).toBeInTheDocument()
    expect(screen.getByText('$4,500')).toBeInTheDocument()
  })

  it('loss: $10,000 to $8,000 = -20% ROI', () => {
    render(<RoiCalc />)
    fireEvent.change(screen.getByLabelText(/final value/i), { target: { value: '8000' } })
    expect(screen.getByText('-20.0%')).toBeInTheDocument()
    expect(screen.getByText(/net loss of \$2,000/i)).toBeInTheDocument()
  })

  it('annualized over 10 years: 50% total = 4.1% per year', () => {
    render(<RoiCalc />)
    fireEvent.change(screen.getByLabelText(/holding period/i), { target: { value: '10' } })
    expect(screen.getByText('4.1%')).toBeInTheDocument()
  })

  it('shows formula footnote', () => {
    render(<RoiCalc />)
    expect(screen.getByText(/ROI = \(final value minus total cost\)/i)).toBeInTheDocument()
  })
})
