import { render, screen, fireEvent } from '@testing-library/react'
import RamseyRetirementCalc from '@/components/RamseyRetirementCalc'

describe('RamseyRetirementCalc', () => {
  it('renders heading', () => {
    render(<RamseyRetirementCalc />)
    expect(screen.getByText('Retirement Calculator')).toBeInTheDocument()
  })

  it('defaults: age 30 to 65, $25K + $500/mo at 10% = $2,714,285', () => {
    render(<RamseyRetirementCalc />)
    expect(screen.getByText('$2,714,285')).toBeInTheDocument()
    expect(screen.getByText(/projected nest egg at age 65/i)).toBeInTheDocument()
  })

  it('shows placeholder when retirement age equals current age', () => {
    render(<RamseyRetirementCalc />)
    fireEvent.change(screen.getByLabelText(/retirement age/i), { target: { value: '30' } })
    expect(screen.getByText(/enter your ages/i)).toBeInTheDocument()
  })
})
