import { render, screen, fireEvent } from '@testing-library/react'
import TexasPaycheckCalc from '@/components/TexasPaycheckCalc'

describe('TexasPaycheckCalc', () => {
  it('renders heading', () => {
    render(<TexasPaycheckCalc />)
    expect(screen.getByText('Texas Paycheck Calculator')).toBeInTheDocument()
  })

  it('defaults: $75,000 single in Texas = $5,133/month, $0 state tax', () => {
    render(<TexasPaycheckCalc />)
    expect(screen.getByText('$5,133')).toBeInTheDocument()
    expect(screen.getAllByText('$61,592').length).toBeGreaterThan(0)
    expect(screen.getByText('$0')).toBeInTheDocument()
  })

  it('shows placeholder when salary is 0', () => {
    render(<TexasPaycheckCalc />)
    fireEvent.change(screen.getByLabelText(/annual salary/i), { target: { value: '0' } })
    expect(screen.getByText(/calculate your texas paycheck/i)).toBeInTheDocument()
  })
})
