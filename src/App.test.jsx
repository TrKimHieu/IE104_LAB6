import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, it, expect } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())

it('thêm việc mới và cập nhật bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))

  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('hiện lỗi khi thêm tên chỉ có khoảng trắng', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Tên công việc'), '   ')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))

  expect(screen.getByRole('alert')).toHaveTextContent('Tên công việc phải dài 1-100 ký tự')
})

it('lọc và xóa công việc', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Tên công việc'), 'Việc A')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
  await user.type(screen.getByLabelText('Tên công việc'), 'Việc B')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))

  await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
  await user.click(screen.getByRole('button', { name: 'Đã xong' }))
  expect(screen.getByText('Việc A')).toBeInTheDocument()
  expect(screen.queryByText('Việc B')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Tất cả' }))
  await user.click(screen.getAllByRole('button', { name: 'Xóa' })[0])
  expect(screen.queryByText('Việc A')).not.toBeInTheDocument()
})

it('xóa các việc đã hoàn thành', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Tên công việc'), 'Việc A')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
  await user.type(screen.getByLabelText('Tên công việc'), 'Việc B')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))

  await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
  await user.click(screen.getByRole('button', { name: 'Xóa đã xong' }))

  expect(screen.queryByText('Việc A')).not.toBeInTheDocument()
  expect(screen.getByText('Việc B')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('hiện thông báo khi chưa có công việc', async () => {
  render(<App />)
  expect(screen.getByText('Chưa có công việc')).toBeInTheDocument()
})
