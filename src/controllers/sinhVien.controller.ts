import { Request, Response, NextFunction } from 'express';
import {
  layDanhSachSinhVien,
  laySinhVienTheoMa,
  taoSinhVien,
} from '../services/sinhVien.service.js';

export const getDanhSachSinhVien = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const data = await layDanhSachSinhVien();
    res.status(200).json({
      success: true,
      message: 'Lấy danh sách sinh viên thành công',
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getSinhVienTheoMa = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const maSV = String(req.params.maSV ?? '').trim();
    const data = await laySinhVienTheoMa(maSV);

    if (!data) {
      res.status(404).json({
        success: false,
        message: `Không tìm thấy sinh viên có mã ${maSV}`,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Lấy thông tin sinh viên thành công',
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const postSinhVien = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { maSV, hoTen, email, maLop } = req.body ?? {};

    if (!maSV || !hoTen || !email || !maLop) {
      res.status(400).json({
        success: false,
        message: 'Thiếu trường bắt buộc: maSV, hoTen, email, maLop',
      });
      return;
    }

    const data = await taoSinhVien({
      maSV: String(maSV).trim(),
      hoTen: String(hoTen).trim(),
      email: String(email).trim(),
      maLop: String(maLop).trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Thêm sinh viên thành công',
      data,
    });
  } catch (error) {
    const err = error as Error & { statusCode?: number };
    if (err.statusCode === 409) {
      res.status(409).json({
        success: false,
        message: err.message,
      });
      return;
    }
    next(error);
  }
};
