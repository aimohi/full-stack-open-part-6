import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { getAnecdotes } from './requests'
import { useAnecdotes } from './hooks/useAnecdotes' 
import useNotify from './hooks/useNotify'

const App = () => {
    const { anecdotes, isPending, isError, addVote } = useAnecdotes() 
    const { showNotification } = useNotify()
    const handleVote = (anecdote) => {
        addVote(anecdote)
        showNotification(`anecdote '${anecdote.content}' voted`)
    }

    if (isError) {
        return <div>anecdote service not available due to problems in server</div>
    }

    if (isPending) {
        return <div>loading data...</div>
    }


  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App