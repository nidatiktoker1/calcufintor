import { render, screen, fireEvent } from '@testing-library/react'
import TvmCalc from '@/components/TvmCalc'

describe('TvmCalc', () => {
  it('renders heading', () => {
    render(<TvmCalc />)
    expect(screen.getByText('Time Value of Money Calculator')).toBeInTheDocument()
  })

  it('defaults: $10k + $200/month at 7% for 10 years = $54,714', () => {
    render(<TvmCalc />)
    expect(screen.getByText('$54,714')).toBeInTheDocument()
    expect(screen.getByText('$34,000')).toBeInTheDocument()
    expect(screen.getByText('$20,714')).toBeInTheDocument()
  })

  it('no contributions: $10k at 7% for 10 years = $20,097', () => {
    render(<TvmCalc />)
    fireEvent.change(screen.getByLabelText(/monthly contribution/i), { target: { value: '0' } })
    expect(screen.getByText('$20,097')).toBeInTheDocument()
  })

  it('rule of 72 doubling time at 7% is 10.3 years', () => {
    render(<TvmCalc />)
    expect(screen.getByText('10.3 yrs')).toBeInTheDocument()
  })

  it('shows placeholder when years is 0', () => {
    render(<TvmCalc />)
    fireEvent.change(screen.getByLabelText(/^years$/i), { target: { value: '0' } })
    expect(screen.getByText(/enter a starting amount/i)).toBeInTheDocument()
  })
})
