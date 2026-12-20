import { render, screen, fireEvent } from '@testing-library/react'
import DividendCalc from '@/components/DividendCalc'

describe('DividendCalc', () => {
  it('renders heading', () => {
    render(<DividendCalc />)
    expect(screen.getByText('Dividend Calculator')).toBeInTheDocument()
  })

  it('renders share and dividend inputs', () => {
    render(<DividendCalc />)
    expect(screen.getByLabelText(/number of shares/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/annual dividend per share/i)).toBeInTheDocument()
  })

  it('defaults: 100 shares x $2 = $200 annual income at 4.0% yield', () => {
    render(<DividendCalc />)
    expect(screen.getByText('$200')).toBeInTheDocument()
    expect(screen.getByText('Annual Dividend Income')).toBeInTheDocument()
    expect(screen.getAllByText(/4\.0%/).length).toBeGreaterThan(0)
  })

  it('defaults: monthly average $17 and quarterly payment $50', () => {
    render(<DividendCalc />)
    expect(screen.getByText('$17')).toBeInTheDocument()
    expect(screen.getByText('Monthly Average')).toBeInTheDocument()
    expect(screen.getByText('$50')).toBeInTheDocument()
    expect(screen.getByText('Per Payment')).toBeInTheDocument()
  })

  it('defaults: 10 years, 5% growth, DRIP gives $477 year-10 income and $3,167 total', () => {
    render(<DividendCalc />)
    // Hand-verified: shares compound 100 -> 163.34, year 10 income $477.17,
    // total dividends $3,166.84 (displayed rounded).
    expect(screen.getByText('$477')).toBeInTheDocument()
    expect(screen.getByText('$3,167')).toBeInTheDocument()
    expect(screen.getByText(/163\.34/)).toBeInTheDocument()
  })

  it('without DRIP, 5% growth gives $310 year-10 income', () => {
    render(<DividendCalc />)
    fireEvent.click(screen.getByLabelText(/reinvest dividends/i))
    expect(screen.getByText('$310')).toBeInTheDocument()
    expect(screen.getByText(/without DRIP/i)).toBeInTheDocument()
  })

  it('flat dividend, no DRIP: $200 a year, $2,000 over 10 years', () => {
    render(<DividendCalc />)
    fireEvent.click(screen.getByLabelText(/reinvest dividends/i))
    fireEvent.change(screen.getByLabelText(/annual dividend growth/i), { target: { value: '0' } })
    expect(screen.getByText('$2,000')).toBeInTheDocument()
  })

  it('shows placeholder when shares are 0', () => {
    render(<DividendCalc />)
    fireEvent.change(screen.getByLabelText(/number of shares/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your shares/i)).toBeInTheDocument()
  })

  it('shows assumptions footnote', () => {
    render(<DividendCalc />)
    expect(screen.getByText(/not investment advice/i)).toBeInTheDocument()
  })
})
