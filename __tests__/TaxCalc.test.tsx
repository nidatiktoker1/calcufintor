import { render, screen, fireEvent } from '@testing-library/react'
import TaxCalc from '@/components/TaxCalc'

describe('TaxCalc', () => {
  it('renders heading', () => {
    render(<TaxCalc />)
    expect(screen.getByText('Federal Income Tax Calculator')).toBeInTheDocument()
  })

  it('renders income input', () => {
    render(<TaxCalc />)
    expect(screen.getByLabelText(/annual gross income/i)).toBeInTheDocument()
  })

  it('shows placeholder when income is 0', () => {
    render(<TaxCalc />)
    const input = screen.getByLabelText(/annual gross income/i)
    fireEvent.change(input, { target: { value: '0' } })
    expect(screen.getByText(/enter your income/i)).toBeInTheDocument()
  })

  it('shows Federal Tax, SS + Medicare, Effective Rate, Take-Home labels', () => {
    render(<TaxCalc />)
    expect(screen.getByText('Federal Tax')).toBeInTheDocument()
    expect(screen.getByText('SS + Medicare')).toBeInTheDocument()
    expect(screen.getByText('Effective Rate')).toBeInTheDocument()
    expect(screen.getByText('Take-Home/yr')).toBeInTheDocument()
  })

  it('shows Marginal Tax Bracket label', () => {
    render(<TaxCalc />)
    expect(screen.getByText('Marginal Tax Bracket')).toBeInTheDocument()
  })

  it('shows take-home monthly row', () => {
    render(<TaxCalc />)
    expect(screen.getByText('Monthly Take-Home')).toBeInTheDocument()
  })

  it('updates when income changes', () => {
    render(<TaxCalc />)
    const input = screen.getByLabelText(/annual gross income/i)
    fireEvent.change(input, { target: { value: '100000' } })
    expect(screen.getByText('Taxable Income')).toBeInTheDocument()
  })

  it('calculates correct 2026 federal tax for $75,000 single', () => {
    render(<TaxCalc />)
    // 2026 single: $16,100 standard deduction, brackets from Rev. Proc. 2025-32
    expect(screen.getByText('$7,670')).toBeInTheDocument()
    expect(screen.getByText('$61,592')).toBeInTheDocument()
    expect(screen.getByText('17.9%')).toBeInTheDocument()
  })

  it('applies the 2026 Social Security wage cap at $200,000', () => {
    render(<TaxCalc />)
    const input = screen.getByLabelText(/annual gross income/i)
    fireEvent.change(input, { target: { value: '200000' } })
    // 6.2% x $184,500 cap + 1.45% x $200,000 = $14,339
    expect(screen.getByText('$14,339')).toBeInTheDocument()
  })

  it('recalculates for married filing jointly', () => {
    render(<TaxCalc />)
    fireEvent.change(screen.getByLabelText(/filing status/i), { target: { value: 'marriedJoint' } })
    // $75,000 MFJ 2026: $32,200 standard deduction -> $4,640 federal tax
    expect(screen.getByText('$4,640')).toBeInTheDocument()
  })

  it('shows disclaimer text', () => {
    render(<TaxCalc />)
    expect(screen.getByText(/federal tax only/i)).toBeInTheDocument()
  })
})
