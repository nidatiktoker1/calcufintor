import { render, screen, fireEvent } from '@testing-library/react'
import CapitalGainsCalc from '@/components/CapitalGainsCalc'

describe('CapitalGainsCalc', () => {
  it('renders heading', () => {
    render(<CapitalGainsCalc />)
    expect(screen.getByText('Capital Gains Tax Calculator')).toBeInTheDocument()
  })

  it('defaults: $15,000 long-term gain, single, $60k other income = $2,250 tax at 15%', () => {
    render(<CapitalGainsCalc />)
    expect(screen.getByText('$2,250')).toBeInTheDocument()
    expect(screen.getByText(/15\.0% effective rate/)).toBeInTheDocument()
    expect(screen.getByText('$22,750')).toBeInTheDocument()
  })

  it('stacking: $40k other income puts $9,450 of gain in the 0% band, tax $833', () => {
    render(<CapitalGainsCalc />)
    fireEvent.change(screen.getByLabelText(/other taxable income/i), { target: { value: '40000' } })
    // 5,550 x 15% = $832.50, displayed rounded
    expect(screen.getByText('$833')).toBeInTheDocument()
  })

  it('married filing jointly: $50k gain on $80k other income = $4,665 tax', () => {
    render(<CapitalGainsCalc />)
    fireEvent.change(screen.getByLabelText(/purchase price/i), { target: { value: '50000' } })
    fireEvent.change(screen.getByLabelText(/sale price/i), { target: { value: '100000' } })
    fireEvent.change(screen.getByLabelText(/other taxable income/i), { target: { value: '80000' } })
    fireEvent.change(screen.getByLabelText(/filing status/i), { target: { value: 'marriedJoint' } })
    // 0% room 98,900-80,000=18,900; remaining 31,100 x 15% = $4,665
    expect(screen.getByText('$4,665')).toBeInTheDocument()
  })

  it('shows capital loss message when sale price is below purchase price', () => {
    render(<CapitalGainsCalc />)
    fireEvent.change(screen.getByLabelText(/sale price/i), { target: { value: '8000' } })
    expect(screen.getByText(/\$2,000 capital loss/i)).toBeInTheDocument()
    expect(screen.getByText(/\$3,000 per year/i)).toBeInTheDocument()
  })

  it('shows assumptions footnote with Rev. Proc. source', () => {
    render(<CapitalGainsCalc />)
    expect(screen.getByText(/Rev\. Proc\. 2025-32/i)).toBeInTheDocument()
  })
})
