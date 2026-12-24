import { UniqueConstraintError } from 'sequelize';
import { ISinhVienDTO } from '../dtos/sinhVien.dto.js';
import SinhVien from '../models/SinhVien.js';

const toDTO = (sv: SinhVien): ISinhVienDTO => ({
  maSV: sv.maSV,
  hoTen: sv.hoTen,
  email: sv.email,
  maLop: sv.maLop,
});

export const layDanhSachSinhVien = async (): Promise<ISinhVienDTO[]> => {
  const rows = await SinhVien.findAll({
    order: [['maSV', 'ASC']],
  });
  return rows.map(toDTO);
};

export const laySinhVienTheoMa = async (maSV: string): Promise<ISinhVienDTO | null> => {
  const sv = await SinhVien.findByPk(maSV);
  return sv ? toDTO(sv) : null;
};

export const taoSinhVien = async (dto: ISinhVienDTO): Promise<ISinhVienDTO> => {
  const existing = await SinhVien.findByPk(dto.maSV);
  if (existing) {
    const err = new Error(`Mã sinh viên ${dto.maSV} đã tồn tại`) as Error & { statusCode?: number };
    err.statusCode = 409;
    throw err;
  }

  try {
    const created = await SinhVien.create({
      maSV: dto.maSV,
      hoTen: dto.hoTen,
      email: dto.email,
      maLop: dto.maLop,
    });
    return toDTO(created);
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      const err = new Error(`Mã sinh viên ${dto.maSV} đã tồn tại`) as Error & { statusCode?: number };
      err.statusCode = 409;
      throw err;
    }
    throw error;
  }
};
