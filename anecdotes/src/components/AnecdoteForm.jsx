import { useAnecdoteActions } from "./../store"
import { useNotificationActions } from "./../notificationStore"

const AnecdoteForm = () => {
    const { add } = useAnecdoteActions()
    const { setNotification } = useNotificationActions()
    const addAnecdote = async (event) => {
        event.preventDefault()
        const content = event.target.anecdote.value
        await add(content)
        setNotification(`you created '${content}'`, 5)
        event.target.reset()
    }
    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                    <input data-testid="new" name="anecdote" />
                </div>
                <button>create</button>
            </form>
        </div>
    )
}

export default AnecdoteForm