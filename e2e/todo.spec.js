import { test, expect } from '@playwright/test'

test('thêm rồi hoàn thành một việc', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()

  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})

test('lọc và giữ dữ liệu sau khi tải lại trang', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Việc 1')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByLabel('Tên công việc').fill('Việc 2')
  await page.getByRole('button', { name: 'Thêm' }).click()

  await page.getByRole('checkbox', { name: 'Việc 1' }).check()
  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByText('Việc 2')).toBeVisible()
  await expect(page.getByText('Việc 1')).not.toBeVisible()

  await page.reload()
  await expect(page.getByText('Việc 1')).toBeVisible()
  await expect(page.getByText('Việc 2')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})
