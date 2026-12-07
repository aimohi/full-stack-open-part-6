import { useAnecdotes, useAnecdoteActions, useAnecdoteFilter } from "./../store"
import { useNotificationActions } from "./../notificationStore"

const AnecdoteList = () => {
    const anecdotes = useAnecdotes()
    const filter = useAnecdoteFilter()
    const { voteForAnecdote, remove } = useAnecdoteActions()
    const { setNotification } = useNotificationActions()
    const vote = (id) => {
        voteForAnecdote(id)
        setNotification(`you voted '${anecdotes.find((a) => a.id === id).content}'`, 5)
    }
    const deleteAnecdote = (id) => {
        remove(id)
        setNotification(`you deleted '${anecdotes.find((a) => a.id === id).content}'`, 5)
    }
    const filteredAnecdotes = anecdotes.filter((anecdote) =>
        anecdote.content.toLowerCase().includes(filter.toLowerCase())
    )
    const sortedAnecdotes = [...filteredAnecdotes].toSorted((a, b) => b.votes - a.votes)
    return (
        <div>
            {sortedAnecdotes.map((anecdote) => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => vote(anecdote.id)}>vote</button>
                        {anecdote.votes === 0 && (
                            <button onClick={() => deleteAnecdote(anecdote.id)}>delete</button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList