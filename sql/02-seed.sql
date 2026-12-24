-- Insert mock data into dbo.SinhVien
SET NOCOUNT ON;

-- Use the database
USE QuanLySinhVienDB;

-- Insert data if not already present
IF NOT EXISTS (SELECT 1 FROM dbo.SinhVien WHERE MaSinhVien = N'SV001')
BEGIN
    INSERT INTO dbo.SinhVien (MaSinhVien, HoTen, NgaySinh, Lop)
    VALUES (N'SV001', N'Nguyễn Văn A', '2000-01-01', N'CNTT1');
    PRINT 'Inserted SV001.';
END
ELSE
BEGIN
    PRINT 'SV001 already exists.';
END

IF NOT EXISTS (SELECT 1 FROM dbo.SinhVien WHERE MaSinhVien = N'SV002')
BEGIN
    INSERT INTO dbo.SinhVien (MaSinhVien, HoTen, NgaySinh, Lop)
    VALUES (N'SV002', N'Lê Thị B', '2000-02-02', N'CNTT2');
    PRINT 'Inserted SV002.';
END
ELSE
BEGIN
    PRINT 'SV002 already exists.';
END