import { useEffect, useState } from 'react'

/**
 * TaskForm is used both to add a new task and to edit an existing one.
 * When `editingTask` is set, the fields are pre-filled with its details.
 */
export default function TaskForm({ editingTask, onAdd, onUpdate, onCancelEdit }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  // Fill the form when a task is selected for editing,
  // and clear it when editing is cancelled or finished.
  useEffect(() => {
    if (editingTask) {
      setName(editingTask.name)
      setDescription(editingTask.description)
    } else {
      setName('')
      setDescription('')
    }
    setError('')
  }, [editingTask])

  // Validate that both fields are filled, then add or update the task.
  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !description.trim()) {
      setError('Please fill in both the task name and the description.')
      return
    }

    if (editingTask) {
      onUpdate(editingTask.id, name.trim(), description.trim())
    } else {
      onAdd(name.trim(), description.trim())
    }

    // Clear the fields after a successful submit.
    setName('')
    setDescription('')
    setError('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2>{editingTask ? 'Edit task' : 'Add a task'}</h2>

      <div className="form-fields">
        <label>
          Task name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Study for the exam"
          />
        </label>

        <label>
          Description
          <input
            type="text"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="A few details about the task"
          />
        </label>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-buttons">
        <button type="submit">{editingTask ? 'Save changes' : 'Add task'}</button>

        {editingTask && (
          <button type="button" className="secondary-button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
