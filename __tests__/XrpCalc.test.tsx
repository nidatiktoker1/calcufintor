import { render, screen, fireEvent } from '@testing-library/react'
import XrpCalc from '@/components/XrpCalc'

describe('XrpCalc', () => {
  it('renders heading', () => {
    render(<XrpCalc />)
    expect(screen.getByText('XRP Calculator')).toBeInTheDocument()
  })

  it('defaults: 1,000 XRP at $2.50 = $2,500', () => {
    render(<XrpCalc />)
    expect(screen.getByText('$2,500')).toBeInTheDocument()
    expect(screen.getByText(/value of 1,000 xrp/i)).toBeInTheDocument()
  })

  it('shows placeholder when amount is 0', () => {
    render(<XrpCalc />)
    fireEvent.change(screen.getByLabelText(/xrp amount/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your xrp amount/i)).toBeInTheDocument()
  })
})
