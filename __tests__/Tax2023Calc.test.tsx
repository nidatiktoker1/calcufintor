import { render, screen, fireEvent } from '@testing-library/react'
import Tax2023Calc from '@/components/Tax2023Calc'

describe('Tax2023Calc', () => {
  it('renders heading', () => {
    render(<Tax2023Calc />)
    expect(screen.getByText('2023 Tax Calculator')).toBeInTheDocument()
  })

  it('defaults: $75,000 single in 2023 = $8,761 federal, $5,042/month', () => {
    render(<Tax2023Calc />)
    expect(screen.getByText('$8,761')).toBeInTheDocument()
    expect(screen.getByText('$5,042')).toBeInTheDocument()
    expect(screen.getAllByText('$60,501').length).toBeGreaterThan(0)
  })

  it('shows placeholder when salary is 0', () => {
    render(<Tax2023Calc />)
    fireEvent.change(screen.getByLabelText(/annual salary/i), { target: { value: '0' } })
    expect(screen.getByText(/enter your 2023 annual salary/i)).toBeInTheDocument()
  })
})
