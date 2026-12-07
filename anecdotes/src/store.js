import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const anecdotesAtStart = [
  'If it hurts, do it more often',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
]

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set) => ({
    anecdotes: [],
    filter: '',
    actions: {
        add: async (content) => {
            const newAnecdote = await anecdoteService.createNew(content)
            set((state) => ({
                anecdotes: [...state.anecdotes, newAnecdote]
            }))
        },
        voteForAnecdote: async (id) => {
            const anecdoteToVote = useAnecdoteStore.getState().anecdotes.find(a => a.id === id)
            const updatedAnecdote = await anecdoteService.update(id, { ...anecdoteToVote, votes: anecdoteToVote.votes + 1 })
            set((state) => ({
                anecdotes: state.anecdotes.map(a => a.id === id ? updatedAnecdote : a)
            }))
        },
        createAnecdote: (content) => set((state) => ({
            anecdotes: [...state.anecdotes, { content, id: getId(), votes: 0 }]
        })),
        setFilter: (filter) => set({ filter }),
        initialize: async () => {
            const anecdotes = await anecdoteService.getAll()
            set({ anecdotes })
        },
        remove: async (id) => {
            await anecdoteService.remove(id)
            set((state) => ({
                anecdotes: state.anecdotes.filter(a => a.id !== id)
            }))
        }
    },
    filteredAnecdotes: () => {
        const { anecdotes, filter } = useAnecdoteStore.getState()
        let result = anecdotes
        if (filter) {
            result = anecdotes.filter(anecdote => anecdote.content.toLowerCase().includes(filter.toLowerCase()))
        }
        return result.sort((a, b) => b.votes - a.votes)
    }
}))


export const useAnecdotes = () => useAnecdoteStore((state) => state.filteredAnecdotes())
export const useAnecdoteFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)

export default useAnecdoteStore