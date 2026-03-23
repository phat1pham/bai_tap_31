import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dsSinhVien: [
    {
      id: 1,
      name: "Nguyen Van A",
      SDT: "123456789",
      email: "nguyenvana@email.com",
    },
    {
      id: 2,
      name: "Tran Thi B",
      SDT: "987654321",
      email: "tranthib@email.com",
    },
  ],
  sinhVien: {
    id: 1,
    name: "Nguyen Van A",
    SDT: "123456789",
    email: "nguyenvana@email.com",
  },
};

const ThongTinSinhVienReducers = createSlice({
  name: "ThongTinSinhVienReducers",
  initialState,
  reducers: {
    themSinhVien: (state, action) => {
      //   state.push(action.payload);
      const sinhVienMoi = { ...action.payload };
      const sv = state.dsSinhVien.find((sp) => sp.id == sinhVienMoi.id);

      if (!sv) {
        state.dsSinhVien.push(sinhVienMoi);
      }
    },
    capNhatSinhVien: (state, action) => {
      //   state.push(action.payload);
      const sinhVienMoi = { ...action.payload };
      const sv = state.dsSinhVien.find((sp) => sp.id == sinhVienMoi.id);

      if (sv) {
        const index = state.dsSinhVien.indexOf(sv);
        state.dsSinhVien[index] = sinhVienMoi;
      }
    },
    xoaSinhVien: (state, action) => {
      const maSV = action.payload;
      state.dsSinhVien = state.dsSinhVien.filter((sv) => sv.id != maSV);
    },
    selectSinhVien: (state, action) => {
      const sinhVienDuocChon = state.dsSinhVien.find(
        (sv) => sv.id == action.payload,
      );
      if (sinhVienDuocChon) {
        state.sinhVien = sinhVienDuocChon;
      }
    },
  },
});

export const { themSinhVien, capNhatSinhVien, xoaSinhVien, selectSinhVien } =
  ThongTinSinhVienReducers.actions;

export default ThongTinSinhVienReducers.reducer;
