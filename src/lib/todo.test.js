import { describe, it, expect, beforeEach } from 'vitest'
import {
  clearCompleted,
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  toggleTask,
} from './todo'

describe('createTask', () => {
  it('từ chối tên chỉ có khoảng trắng', () => {
    expect(() => createTask('   ')).toThrow()
  })

  it('chấp nhận tên đúng 100 ký tự', () => {
    expect(createTask('a'.repeat(100)).title).toHaveLength(100)
  })

  it('chấp nhận tên đúng 1 ký tự', () => {
    expect(createTask('a').title).toBe('a')
  })

  it('từ chối tên dài 101 ký tự', () => {
    expect(() => createTask('a'.repeat(101))).toThrow()
  })
})

describe('todo operations', () => {
  const base = [
    { id: '1', title: 'A', done: false },
    { id: '2', title: 'B', done: true },
  ]

  it('toggleTask đảo trạng thái đúng việc', () => {
    expect(toggleTask(base, '1')[0].done).toBe(true)
  })

  it('removeTask xóa đúng việc', () => {
    expect(removeTask(base, '1')).toEqual([{ id: '2', title: 'B', done: true }])
  })

  it('filterTasks lọc theo active và done', () => {
    expect(filterTasks(base, 'active')).toHaveLength(1)
    expect(filterTasks(base, 'done')[0].id).toBe('2')
  })

  it('countRemaining đếm việc chưa xong', () => {
    expect(countRemaining(base)).toBe(1)
  })

  it('clearCompleted chỉ giữ lại việc chưa xong', () => {
    expect(clearCompleted(base)).toEqual([{ id: '1', title: 'A', done: false }])
  })
})

describe('loadTasks', () => {
  beforeEach(() => localStorage.clear())

  it('trả về mảng rỗng khi chưa có dữ liệu', () => {
    expect(loadTasks()).toEqual([])
  })
})
