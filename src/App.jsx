import { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

// Key used to store the tasks in the browser's localStorage.
const STORAGE_KEY = 'tasks'

// Sample tasks shown the first time the app is opened (no saved data yet).
const starterTasks = [
  {
    id: 1,
    name: 'Buy groceries',
    description: 'Milk, eggs, bread and coffee.',
    completed: false,
  },
  {
    id: 2,
    name: 'Review React hooks',
    description: 'Read the notes about useState and useEffect.',
    completed: true,
  },
]

// Read the tasks from localStorage when the app starts.
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return starterTasks
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : starterTasks
  } catch {
    return starterTasks
  }
}

/**
 * App holds the task list, the task currently being edited and the filter.
 * Tasks are loaded from localStorage on startup and saved whenever they change.
 */
export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all')

  // Save the task list to localStorage every time it changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // Add a new active task at the top of the list.
  function addTask(name, description) {
    const newTask = {
      id: Date.now(),
      name,
      description,
      completed: false,
    }
    setTasks([newTask, ...tasks])
  }

  // Update the name and description of the task being edited.
  function updateTask(id, name, description) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, name, description } : task,
      ),
    )
    setEditingTask(null) // close the edit form
  }

  // Switch a task between active and completed.
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  // Ask for confirmation, then remove the task from the list.
  function deleteTask(id) {
    const task = tasks.find((task) => task.id === id)
    if (!task) return
    if (!window.confirm(`Delete "${task.name}"?`)) return

    setTasks(tasks.filter((task) => task.id !== id))

    // If the deleted task was being edited, close the edit form.
    if (editingTask && editingTask.id === id) {
      setEditingTask(null)
    }
  }

  // Keep only the tasks that match the selected filter.
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.length - activeCount

  const filterLabels = { all: 'All', active: 'Active', completed: 'Completed' }

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <TaskForm
        editingTask={editingTask}
        onAdd={addTask}
        onUpdate={updateTask}
        onCancelEdit={() => setEditingTask(null)}
      />

      <div className="list-header">
        <h2>Tasks ({tasks.length})</h2>

        <div className="filters">
          {['all', 'active', 'completed'].map((value) => (
            <button
              key={value}
              type="button"
              className={filter === value ? 'filter-button active' : 'filter-button'}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {filterLabels[value]}
            </button>
          ))}
        </div>
      </div>

      <p className="summary">
        {activeCount} active · {completedCount} completed
      </p>

      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onEdit={setEditingTask}
        onDelete={deleteTask}
      />
    </div>
  )
}
