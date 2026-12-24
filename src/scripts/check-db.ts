import 'dotenv/config';
import { QueryTypes } from 'sequelize';
import sequelize from '../config/database.js';

async function checkDb(): Promise<void> {
  try {
    await sequelize.authenticate();

    const dbRows = await sequelize.query<{ dbName: string }>(
      'SELECT DB_NAME() AS dbName',
      { type: QueryTypes.SELECT }
    );
    const dbName = dbRows[0]?.dbName ?? 'unknown';

    const sinhViens = await sequelize.query(
      'SELECT TOP 5 maSV, hoTen, email, maLop FROM dbo.SinhVien ORDER BY maSV',
      { type: QueryTypes.SELECT }
    );

    console.log(`[OK] Kết nối SQL Server thành công! Database: ${dbName}`);
    console.log(`[OK] Đọc được bảng dbo.SinhVien (${sinhViens.length} dòng mẫu):`);
    console.table(sinhViens);
  } catch (error) {
    console.error('[ERROR] Kiểm tra kết nối SQL Server thất bại:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

void checkDb();
