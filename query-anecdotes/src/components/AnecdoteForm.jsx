import { useAnecdotes } from '../hooks/useAnecdotes' 
import useNotify from '../hooks/useNotify'

const AnecdoteForm = () => {
    const { addAnecdote } = useAnecdotes()
    const { showNotification } = useNotify()
  const onCreate = async (event) => {
    event.preventDefault()
      const content = event.target.anecdote.value
      try {
          await addAnecdote(content)
          showNotification(`anecdote '${content}' created`)
      }
      catch (error) {
          showNotification(`too short anecdote, must have length 5 or more`)
      }
    event.target.reset()
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm