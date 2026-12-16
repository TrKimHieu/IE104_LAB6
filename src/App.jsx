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
import { FirebaseCrashlytics } from '@firebase/crashlytics/react'
import { app } from './lib/firebase'
import { track } from './lib/analytics'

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

  const [crash, setCrash] = useState(false)
  const debug = new URLSearchParams(window.location.search).get('debug') === '1'
  if (crash) throw new Error('Lỗi thử Crashlytics')

  function changeFilter(key) {
    setFilter(key)
    track('change_filter', { filter: key })
  }

  function handleToggle(task) {
    if (!task.done) track('complete_task')
    setTasks((current) => toggleTask(current, task.id))
  }

  function handleRemove(task) {
    track('delete_task', { was_done: task.done })
    setTasks((current) => removeTask(current, task.id))
  }

  function handleSubmit(event) {
    event.preventDefault()
    try {
      const task = createTask(title)
      track('add_task', { title_length: task.title.length })
      setTasks((current) => [...current, task])
      setTitle('')
      setError('')
    } catch (err) {
      track('task_invalid', { reason: title.trim().length === 0 ? 'empty' : 'too_long' })
      setError(err.message)
    }
  }

  const visibleTasks = filterTasks(tasks, filter)
  const remaining = countRemaining(tasks)

  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: 640, margin: '40px auto', padding: 16 }}>
      {app && (
        <FirebaseCrashlytics
          firebaseApp={app}
          crashlyticsOptions={{ appVersion: import.meta.env.VITE_APP_VERSION }}
        />
      )}
      <h1>Quản lý công việc</h1>
      {debug && (
        <button type="button" onClick={() => setCrash(true)}>
          Gây lỗi thử
        </button>
      )}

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
            onClick={() => changeFilter(item.key)}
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

      {visibleTasks.length === 0 ? (
        <p>Chưa có công việc</p>
      ) : (
      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task)}
              />
              {task.title}
            </label>
            <button type="button" onClick={() => handleRemove(task)}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
      )}
    </main>
  )
}
