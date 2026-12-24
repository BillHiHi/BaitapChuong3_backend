import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import sequelize from './config/database.js';
import sinhVienRoutes from './routes/sinhVien.routes.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(helmet());
app.use(cors());
app.use(express.json()); // Đọc body JSON từ request

app.use('/api/v1/sinh-vien', sinhVienRoutes);

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API Quản lý sinh viên đang hoạt động',
    data: { status: 'ok' },
  });
});

app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  console.error('[ERROR]', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Lỗi hệ thống',
  });
});

async function start(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log('[OK] Kết nối SQL Server thành công');

    app.listen(PORT, () => {
      console.log(`API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('[ERROR] Không thể kết nối SQL Server, dừng khởi động API:', error);
    process.exit(1);
  }
}

void start();
