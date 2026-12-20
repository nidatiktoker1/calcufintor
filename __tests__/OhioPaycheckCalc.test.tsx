import { render, screen, fireEvent } from '@testing-library/react'
import OhioPaycheckCalc from '@/components/OhioPaycheckCalc'

describe('OhioPaycheckCalc', () => {
  it('renders heading', () => {
    render(<OhioPaycheckCalc />)
    expect(screen.getByText('Ohio Paycheck Calculator')).toBeInTheDocument()
  })

  it('defaults: $75,000 single = $4,998/month, $1,619 Ohio tax', () => {
    render(<OhioPaycheckCalc />)
    expect(screen.getByText('$4,998')).toBeInTheDocument()
    expect(screen.getByText('$1,619')).toBeInTheDocument()
  })

  it('shows placeholder when salary is 0', () => {
    render(<OhioPaycheckCalc />)
    fireEvent.change(screen.getByLabelText(/annual salary/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your annual salary/i)).toBeInTheDocument()
  })
})
