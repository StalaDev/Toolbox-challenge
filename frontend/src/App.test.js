import React from 'react'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'

import App from './App'
import filesReducer from './store/filesSlice'
import { fetchFileList } from './api/filesApi'

jest.mock('./api/filesApi', () => ({
  fetchFileList: jest.fn(() => Promise.resolve([]))
}))

jest.mock('./store/filesSlice', () => {
  const actual = jest.requireActual('./store/filesSlice')
  return {
    __esModule: true,
    ...actual,
    fetchFiles: () => ({ type: 'files/fetchFilesMock' })
  }
})

const baseState = {
  items: [],
  loading: false,
  error: null,
  filter: ''
}

function renderWithState (partialState = {}) {
  const store = configureStore({
    reducer: {
      files: filesReducer
    },
    preloadedState: {
      files: {
        ...baseState,
        ...partialState
      }
    }
  })

  return render(
    <Provider store={store}>
      <App />
    </Provider>
  )
}

beforeEach(() => {
  fetchFileList.mockResolvedValue([])
})

describe('App', () => {
  it('renders the application header', () => {
    renderWithState()
    expect(screen.getByText('React Test App')).toBeInTheDocument()
  })

  it('shows loading indicator when data is fetching', () => {
    renderWithState({ loading: true })
    expect(screen.getByText('Loading data...')).toBeInTheDocument()
  })

  it('displays an error message when the request fails', () => {
    renderWithState({ error: 'Something went wrong' })
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })

it('renders table rows for provided file data', () => {
  const items = [
    {
      file: 'test.csv',
      lines: [
        { text: 'foo', number: 10, hex: 'abc123' },
        { text: 'bar', number: 20, hex: 'def456' }
      ]
    }
  ]

  renderWithState({ items })
  const fileCells = screen.getAllByText('test.csv')
  expect(fileCells).toHaveLength(2)

  expect(screen.getByText('foo')).toBeInTheDocument()
  expect(screen.getByText('bar')).toBeInTheDocument()
  expect(screen.getByText('abc123')).toBeInTheDocument()
  expect(screen.getByText('def456')).toBeInTheDocument()
})
})
