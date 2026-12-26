/**
 * TaskItem displays one task with a checkbox to mark it as completed,
 * an Edit button and a Delete button. Clicking the task text also edits it.
 */
export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <li className={task.completed ? 'task completed' : 'task'}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={
          task.completed
            ? `Mark ${task.name} as active`
            : `Mark ${task.name} as completed`
        }
      />

      <div
        className="task-content"
        onClick={() => onEdit(task)}
        title="Click to edit this task"
      >
        <h3>{task.name}</h3>
        <p>{task.description}</p>
      </div>

      <div className="task-actions">
        <button type="button" className="edit-button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="delete-button" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}
