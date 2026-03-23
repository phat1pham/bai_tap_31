import React, { useState } from "react";
import { useSelector } from "react-redux";
import DanhSachSinhVien from "./DanhSachSinhVien";
import SinhVien from "./SinhVien";

const ThongTinSinhVien = () => {


  return (
    <div className="container mt-4">
      <SinhVien />

      <DanhSachSinhVien />
    </div>
  );
};

export default ThongTinSinhVien;
