import { Router } from 'express';
import {
  getDanhSachSinhVien,
  getSinhVienTheoMa,
  postSinhVien,
} from '../controllers/sinhVien.controller.js';

const router = Router();

// Route chỉ định tuyến, không viết logic xử lý tại đây
router.get('/', getDanhSachSinhVien);
router.get('/:maSV', getSinhVienTheoMa);
router.post('/', postSinhVien);

export default router;
