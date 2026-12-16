# Báo cáo LAB6 - CI/CD với GitHub Actions, Vercel và Firebase

## Thông tin
- Họ tên: 
- Mã số sinh viên: 
- Repo GitHub: https://github.com/TrKimHieu/IE104_LAB5
- Website production (Vercel): 

> Ghi chú: mọi số liệu/ảnh chụp phải là thật, của chính bạn.

## Phần 1 - Website + test
- Số lượng test:
  - Unit (`src/lib/*.test.js`): 
  - Integration/UI (`src/*.test.jsx`): 
  - E2E (`e2e/*.spec.js`): 
- Ảnh chạy `npm test`: `docs/images/p1-npm-test.png`
- Ảnh chạy `npm run test:e2e`: `docs/images/p1-npm-e2e.png`

## Phần 2 - GitHub Actions
- Ảnh workflow xanh (Actions): `docs/images/p2-actions-green.png`
- Ảnh PR bị CI đỏ + dòng log test fail: `docs/images/p2-pr-red.png`

## Phần 3 - Pull request & bảo vệ nhánh main
- Ảnh cấu hình bảo vệ nhánh `main`: `docs/images/p3-branch-protection.png`
- Thông báo khi push thẳng lên `main`: (dán text/ảnh) `docs/images/p3-push-main-blocked.png`
- PR có test đỏ bị khóa merge: `docs/images/p3-pr-blocked.png`
- Danh sách PR đã merge (>= 3):
  1. 
  2. 
  3. 

## Phần 4 - Deploy Vercel
- Link preview PR: 
- Link production: 
- Thời gian đo từ lúc merge đến lúc production cập nhật: ___ phút ___ giây (đo lúc: ___)

## Mở rộng A - Firebase Crashlytics
- Ảnh lỗi thử (?debug=1): `docs/images/a-test-crash.png`
- Thời gian chờ issue lỗi thử xuất hiện: ___
- Ảnh issue crash từ dữ liệu hỏng (có mã phiên bản): `docs/images/a-corrupted-crash.png`
- Link PR sửa lỗi + test hồi quy: 
- Ảnh lỗi đã bắt (handled) sau khi sửa: `docs/images/a-handled-error.png`

### Trả lời
1. **Vì sao test ở Phần 1 không phát hiện lỗi dữ liệu hỏng localStorage?**  
   
2. **Bạn biết bản sửa đã có hiệu lực nhờ thông tin nào trên Crashlytics?**  
   

## Mở rộng B - Firebase Analytics
- Ảnh DebugView có các sự kiện: `docs/images/b-debugview.png`

### Bảng số liệu thật (điền số đo thực tế)
| Sự kiện / chỉ số | Giá trị |
|---|---:|
| Số người dùng thật (>=5) |  |
| `add_task` |  |
| `complete_task` |  |
| `delete_task` |  |
| `change_filter` (all/active/done) |  |
| `task_invalid` (empty/too_long) |  |

### 3 nhận xét + 3 đề xuất
1. Nhận xét (có số): ...  
   Đề xuất: ...
2. Nhận xét (có số): ...  
   Đề xuất: ...
3. Nhận xét (có số): ...  
   Đề xuất: ...
