import { render, screen, fireEvent } from '@testing-library/react'
import VaDisabilityCalc from '@/components/VaDisabilityCalc'

describe('VaDisabilityCalc', () => {
  it('renders heading', () => {
    render(<VaDisabilityCalc />)
    expect(screen.getByText('VA Disability Calculator')).toBeInTheDocument()
  })

  it('defaults: 50% veteran alone = $1,173.68 monthly', () => {
    render(<VaDisabilityCalc />)
    expect(screen.getAllByText('$1,173.68').length).toBeGreaterThan(0)
    expect(screen.getByText(/monthly va disability pay/i)).toBeInTheDocument()
  })

  it('100% rating shows $4,080.37', () => {
    render(<VaDisabilityCalc />)
    fireEvent.change(screen.getByLabelText(/disability rating/i), { target: { value: '100' } })
    expect(screen.getAllByText('$4,080.37').length).toBeGreaterThan(0)
  })
})
