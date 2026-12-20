import { render, screen, fireEvent } from '@testing-library/react'
import CpmCalc from '@/components/CpmCalc'

describe('CpmCalc', () => {
  it('renders heading', () => {
    render(<CpmCalc />)
    expect(screen.getByText('CPM Calculator')).toBeInTheDocument()
  })

  it('defaults: $500 for 100,000 impressions = $5.00 CPM', () => {
    render(<CpmCalc />)
    expect(screen.getByText('$5.00')).toBeInTheDocument()
    expect(screen.getByText(/cost per 1,000 impressions/i)).toBeInTheDocument()
  })

  it('shows placeholder when cost is 0', () => {
    render(<CpmCalc />)
    fireEvent.change(screen.getByLabelText(/campaign cost/i), { target: { value: '0' } })
    expect(screen.getByText(/enter campaign cost/i)).toBeInTheDocument()
  })
})
