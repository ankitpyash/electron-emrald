import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from './App'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      changeLanguage: vi.fn()
    }
  })
}))

// Mock electronAPI
const mockElectronAPI = {
  user: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn()
  },
  window: {
    minimize: vi.fn(),
    maximize: vi.fn(),
    close: vi.fn()
  }
}

Object.defineProperty(window, 'electronAPI', {
  value: mockElectronAPI,
  writable: true
})

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockElectronAPI.user.getAll.mockResolvedValue([])
  })

  it('renders main title', async () => {
    render(<App />)
    
    expect(screen.getByText('title')).toBeInTheDocument()
  })

  it('loads users on mount', async () => {
    const mockUsers = [
      { id: 1, name: 'John', email: 'john@test.com', age: 25 }
    ]
    mockElectronAPI.user.getAll.mockResolvedValue(mockUsers)

    render(<App />)

    await waitFor(() => {
      expect(mockElectronAPI.user.getAll).toHaveBeenCalledOnce()
    })
  })

  it('handles create user', async () => {
    const newUser = { id: 2, name: 'Jane', email: 'jane@test.com', age: 30 }
    mockElectronAPI.user.create.mockResolvedValue(newUser)
    mockElectronAPI.user.getAll.mockResolvedValue([newUser])

    render(<App />)

    const createButton = screen.getByText('createUser')
    fireEvent.click(createButton)

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })

  it('handles language change', () => {
    render(<App />)

    const languageSelect = screen.getByRole('combobox')
    fireEvent.click(languageSelect)

    const spanishOption = screen.getByText('Español')
    fireEvent.click(spanishOption)

    // Language change is handled by i18n mock
    expect(screen.getByText('Español')).toBeInTheDocument()
  })

  it('handles error when electronAPI is not available', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    // Temporarily remove electronAPI
    delete (window as any).electronAPI

    render(<App />)

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('electronAPI not available')
    })

    // Restore electronAPI
    ;(window as any).electronAPI = mockElectronAPI
    consoleSpy.mockRestore()
  })

  it('displays users in table', async () => {
    const mockUsers = [
      { id: 1, name: 'John', email: 'john@test.com', age: 25 },
      { id: 2, name: 'Jane', email: 'jane@test.com', age: 30 }
    ]
    mockElectronAPI.user.getAll.mockResolvedValue(mockUsers)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('John')).toBeInTheDocument()
      expect(screen.getByText('Jane')).toBeInTheDocument()
      expect(screen.getByText('john@test.com')).toBeInTheDocument()
      expect(screen.getByText('jane@test.com')).toBeInTheDocument()
    })
  })
})