import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import PreferencesSection from '@/components/organisms/PreferencesSection'
import { updateProfile } from '@/lib/actions/auth'

vi.mock('@/lib/actions/auth', () => ({
  updateProfile: vi.fn().mockResolvedValue({ success: true })
}))

const user = { nickname: 'tux', default_language: 'en' }

function submitNickname(nickname: string) {
  const { container } = render(<PreferencesSection user={user} />)
  fireEvent.change(screen.getByDisplayValue('tux'), { target: { value: nickname } })
  fireEvent.submit(container.querySelector('form') as HTMLFormElement)
}

describe('PreferencesSection', () => {
  beforeEach(() => {
    vi.mocked(updateProfile).mockClear()
  })

  it('shows the schema error and does not save an invalid nickname', async () => {
    submitNickname('a')

    expect(await screen.findByText('Nickname must be at least 2 characters.')).toBeInTheDocument()
    expect(updateProfile).not.toHaveBeenCalled()
  })

  it('saves valid values', async () => {
    submitNickname('gnu')

    await waitFor(() => expect(updateProfile).toHaveBeenCalledWith({ nickname: 'gnu', default_language: 'en' }))
  })
})
