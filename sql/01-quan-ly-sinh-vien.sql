-- Create database and table for QuanLySinhVienDB
SET NOCOUNT ON;

-- Create database if it doesn't exist
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'QuanLySinhVienDB')
BEGIN
    CREATE DATABASE QuanLySinhVienDB;
    PRINT 'Database QuanLySinhVienDB created.';
END
ELSE
BEGIN
    PRINT 'Database QuanLySinhVienDB already exists.';
END

-- Use the database
USE QuanLySinhVienDB;

-- Create table dbo.SinhVien if it doesn't exist
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name = N'SinhVien' AND xtype = 'U')
BEGIN
    CREATE TABLE dbo.SinhVien (
        MaSinhVien NVARCHAR(10) PRIMARY KEY,
        HoTen NVARCHAR(100) NOT NULL,
        NgaySinh DATE NOT NULL,
        Lop NVARCHAR(50) NOT NULL
    );
    PRINT 'Table dbo.SinhVien created.';
END
ELSE
BEGIN
    PRINT 'Table dbo.SinhVien already exists.';
END