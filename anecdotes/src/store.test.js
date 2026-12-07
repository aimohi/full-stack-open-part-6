import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
    default: {
        getAll: vi.fn(),
        createNew: vi.fn(),
        update: vi.fn(),
        remove: vi.fn()
    }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdoteActions, useAnecdoteState } from './store'

beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: '', actions: useAnecdoteStore.getState().actions })
    vi.clearAllMocks()
})

describe('Anecdote Store', () => {
    it('initializes anecdotes from service', async () => {
        const mockAnecdotes = [
            { content: 'Test anecdote 1', id: '1', votes: 0 },
            { content: 'Test anecdote 2', id: '2', votes: 0 }
        ]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
        const { result } = renderHook(() => useAnecdoteActions())
        await act(async () => {
            await result.current.initialize()
        })
        expect(useAnecdoteStore.getState().anecdotes).toEqual(mockAnecdotes)
    })
    it('component displaying anecdotes gets them in descending order of votes', async () => {
        const mockAnecdotes = [
            { content: 'Test anecdote 1', id: '1', votes: 2 },
            { content: 'Test anecdote 2', id: '2', votes: 5 },
            { content: 'Test anecdote 3', id: '3', votes: 1 }
        ]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
        const { result } = renderHook(() => useAnecdoteActions())
        await act(async () => {
            await result.current.initialize()
        })
        const anecdotesInStore = useAnecdoteStore.getState().anecdotes
        expect(anecdotesInStore).toEqual([
            { content: 'Test anecdote 2', id: '2', votes: 5 },
            { content: 'Test anecdote 1', id: '1', votes: 2 },
            { content: 'Test anecdote 3', id: '3', votes: 1 }
        ])
    })
    it('sets the filter correctly and filters anecdotes based on the filter', async () => {
        const mockAnecdotes = [
            { content: 'Test anecdote 1', id: '1', votes: 2 },
            { content: 'Another anecdote', id: '2', votes: 5 },
            { content: 'Test anecdote 3', id: '3', votes: 1 }
        ]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
        const { result } = renderHook(() => useAnecdoteActions())
        await act(async () => {
            await result.current.initialize()
        })
        act(() => {
            result.current.setFilter('Test')
        })
        const filteredAnecdotes = useAnecdoteStore.getState().anecdotes.filter(a =>
            a.content.toLowerCase().includes(useAnecdoteStore.getState().filter.toLowerCase())
        )
        expect(filteredAnecdotes).toEqual([
            { content: 'Test anecdote 1', id: '1', votes: 2 },
            { content: 'Test anecdote 3', id: '3', votes: 1 }
        ])
    })
    it('increments votes for an anecdote correctly', async () => {
        const mockAnecdotes = [
            { content: 'Test anecdote 1', id: '1', votes: 2 }
        ]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
        anecdoteService.update.mockImplementation((id, updatedAnecdote) => Promise.resolve(updatedAnecdote))
        const { result } = renderHook(() => useAnecdoteActions())
        await act(async () => {
            await result.current.initialize()
        })
        await act(async () => {
            await result.current.voteForAnecdote('1')
        })
        const updatedAnecdote = useAnecdoteStore.getState().anecdotes.find(a => a.id === '1')
        expect(updatedAnecdote.votes).toBe(3)
    })
})

