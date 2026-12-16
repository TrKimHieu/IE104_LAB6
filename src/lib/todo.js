const STORAGE_KEY = 'todos'

export function createTask(title) {
  const trimmed = title.trim()
  if (trimmed.length < 1 || trimmed.length > 100) {
    throw new Error('Tên công việc phải dài 1-100 ký tự')
  }
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: trimmed,
    done: false,
  }
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  )
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

export function clearCompleted(tasks) {
  return tasks.filter((task) => !task.done)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.done)
  if (filter === 'done') return tasks.filter((task) => task.done)
  return tasks
}

export function countRemaining(tasks) {
  return tasks.filter((task) => !task.done).length
}

export function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export { STORAGE_KEY }
