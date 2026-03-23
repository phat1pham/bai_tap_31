import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  themSinhVien,
  capNhatSinhVien,
} from "../redux/reducers/ThongTinSinhVienReducers";

const SinhVien = () => {
  const { sinhVien } = useSelector((state) => state.ThongTinSinhVienReducers);
  const dispatch = useDispatch();
  const [sinhVienData, setSinhVienData] = useState(sinhVien);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSinhVienData({
      ...sinhVienData,
      [name]: name === "id" ? Number(value) : value,
    });
  };

  useEffect(() => {
    setSinhVienData(sinhVien);
  }, [sinhVien]);

  return (
    <div>
      <div className="bg-dark text-white p-3 mb-3 fw-bold fs-5">
        Thông tin sinh viên
      </div>

      <div className="bg-white p-3 rounded shadow-sm mb-4">
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Mã SV</label>
            <input
              type="number"
              name="id"
              className="form-control"
              value={sinhVienData.id}
              onInput={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Họ tên</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={sinhVienData.name}
              onInput={handleChange}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Số điện thoại</label>
            <input
              type="text"
              name="SDT"
              className="form-control"
              value={sinhVienData.SDT}
              onInput={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={sinhVienData.email}
              onInput={handleChange}
            />
          </div>
        </div>

        <button
          className="btn btn-success"
          onClick={(e) => {
            const action = themSinhVien(sinhVienData);
            console.log("action", sinhVien);
            dispatch(action);
          }}
        >
          Thêm sinh viên
        </button>

        <button
          className="btn btn-primary ms-2"
          onClick={(e) => {
            const action = capNhatSinhVien(sinhVienData);
            console.log("action", sinhVien);
            dispatch(action);
          }}
        >
          Cập nhật
        </button>
      </div>
    </div>
  );
};

export default SinhVien;
