import { useEffect, useState } from 'react'
import {
  clearCompleted,
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  saveTasks,
  toggleTask,
} from './lib/todo'

const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'active', label: 'Chưa xong' },
  { key: 'done', label: 'Đã xong' },
]

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function handleSubmit(event) {
    event.preventDefault()
    try {
      const task = createTask(title)
      setTasks((current) => [...current, task])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const visibleTasks = filterTasks(tasks, filter)
  const remaining = countRemaining(tasks)

  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: 640, margin: '40px auto', padding: 16 }}>
      <h1>Quản lý công việc</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="task-title">Tên công việc</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nhập công việc..."
          />
          <button type="submit">Thêm</button>
        </div>
      </form>

      {error && <p role="alert">{error}</p>}

      <div style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            aria-pressed={filter === item.key}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p>Còn {remaining} việc</p>
      <button type="button" onClick={() => setTasks((current) => clearCompleted(current))}>
        Xóa đã xong
      </button>

      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks((current) => toggleTask(current, task.id))}
              />
              {task.title}
            </label>
            <button type="button" onClick={() => setTasks((current) => removeTask(current, task.id))}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
