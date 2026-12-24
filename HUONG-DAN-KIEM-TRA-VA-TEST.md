# Hướng dẫn kiểm tra thông tin kết nối & Test từ đầu tới cuối (Chương 3)

## Phần 1: Cách kiểm tra `DB_PORT`, `DB_USER` và `DB_PASS` trước khi kết nối

### 1. Kiểm tra `DB_PORT` (Cổng TCP của SQL Server)
**Cách 1: Dùng SQL Server Configuration Manager (Chính xác nhất)**
1. Mở **SQL Server Configuration Manager** (tìm trong Start Menu).
2. Vào **SQL Server Network Configuration** → **Protocols for `<tên instance>`** (ví dụ `MSSQLSERVER` hoặc `SQLEXPRESS`).
3. Kiểm tra mục **TCP/IP** phải đang là **Enabled** (nếu Disabled thì chuột phải chọn **Enable** rồi restart dịch vụ SQL Server).
4. Chuột phải vào **TCP/IP** → **Properties** → chuyển sang tab **IP Addresses**.
5. Kéo xuống dưới cùng mục **IPAll**:
   - Xem ô **TCP Port** (thường là `1433`) hoặc **TCP Dynamic Ports** → đó chính là `DB_PORT`.

**Cách 2: Chạy lệnh trong SSMS**
Mở SSMS (kết nối bằng `127.0.0.1` hoặc tên máy) và chạy:
```sql
SELECT local_tcp_port
FROM sys.dm_exec_connections
WHERE session_id = @@SPID;
```

### 2. Kiểm tra `DB_USER` và `DB_PASS`
> **Lưu ý:** SQL Server không cho phép xem lại mật khẩu cũ (`DB_PASS`). Nếu quên mật khẩu, bạn chỉ cần đặt lại mật khẩu mới cho user đó.

1. Mở **SSMS** và đăng nhập bằng **Windows Authentication**.
2. **Kiểm tra chế độ đăng nhập SQL:**
   - Chuột phải vào tên Server (dòng trên cùng trong Object Explorer) → **Properties** → **Security**.
   - Đảm bảo đang chọn **SQL Server and Windows Authentication mode** (nếu mới đổi từ Windows Authentication sang, bạn cần chuột phải tên Server → **Restart**).
3. **Kiểm tra `DB_USER`:**
   - Mở rộng mục **Security** → **Logins** (ở cấp Server).
   - Xem danh sách các tài khoản hiện có (ví dụ `sa`, `sv_app`, ...).
4. **Đặt lại `DB_PASS` (nếu quên) & kiểm tra quyền vào DB:**
   - Chuột phải vào user bạn muốn dùng (ví dụ `sv_app`) → **Properties**.
   - Ở tab **General**: nhập mật khẩu mới vào **Password** và **Confirm password**.
   - Ở tab **User Mapping**: tick chọn database `QuanLySinhVienDB`, ở khung dưới tick **`db_datareader`** và **`db_datawriter`** (hoặc `db_owner` nếu cần) → bấm **OK**.

---

## Phần 2: Chuẩn bị trước khi chạy test

1. Cài đặt gói ORM (nếu chưa cài):
   ```powershell
   pnpm add sequelize@6 tedious
   ```
2. Điền thông tin thật vào file `.env`:
   ```env
   PORT=5000
   DB_HOST=127.0.0.1
   DB_PORT=1433
   DB_NAME=QuanLySinhVienDB
   DB_USER=sv_app
   DB_PASS=mat_khau_cua_ban
   ```

---

## Phần 3: Bảng test từ đầu tới cuối (T01 – T07)

| Mã | Nơi thực hiện | Thao tác | Kết quả mong đợi |
|---|---|---|---|
| **T01** | **SSMS** | Chạy `SELECT * FROM dbo.SinhVien` (sau khi đã chạy `01-quan-ly-sinh-vien.sql` và `02-seed.sql`) | Thấy `SV001`, `SV002` có dấu tiếng Việt; chạy lại `02-seed.sql` không bị trùng dòng |
| **T02** | **Terminal** | `pnpm check:db` | In `[OK] Kết nối SQL Server thành công! Database: QuanLySinhVienDB`, hiện bảng mẫu và tự thoát |
| **T03** | **Terminal** | `pnpm build` | 0 lỗi TypeScript, tạo thư mục `dist/` |
| **T04** | **Terminal + Postman** | Chạy `pnpm dev` → Postman gọi `GET http://localhost:5000/api/v1/sinh-vien` | Log hiện kết nối SQL Server thành công trước `API running at http://localhost:5000`; Postman trả `200` khớp dữ liệu SSMS |
| **T05** | **Postman + Terminal + SSMS** | 1. Postman `POST http://localhost:5000/api/v1/sinh-vien` với body JSON bên dưới<br>2. SSMS chạy `SELECT * FROM dbo.SinhVien WHERE maSV = 'SV003'`<br>3. Terminal bấm `Ctrl+C` rồi chạy lại `pnpm dev`<br>4. Postman `GET http://localhost:5000/api/v1/sinh-vien/SV003` | 1. Trả `201`<br>2. Thấy dòng `SV003`<br>3. Server khởi động lại sạch<br>4. Trả `200`, dữ liệu `SV003` vẫn còn nguyên |
| **T06** | **Postman** | Gửi lại `POST http://localhost:5000/api/v1/sinh-vien` với `maSV: "SV003"` lần 2 | Trả `409`, bảng trong SSMS vẫn chỉ có 1 dòng `SV003` |
| **T07** | **Postman** | Gửi `POST http://localhost:5000/api/v1/sinh-vien` nhưng bỏ trường `hoTen` | Trả `400`, bảng trong SSMS không lưu bản ghi lỗi |

### Body JSON mẫu cho `POST http://localhost:5000/api/v1/sinh-vien`
Chọn **Body → raw → JSON**:
```json
{
  "maSV": "SV003",
  "hoTen": "Ngọc Mai",
  "email": "ngocmai@example.com",
  "maLop": "25CT114"
}
```
