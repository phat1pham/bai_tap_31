import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { xoaSinhVien, selectSinhVien } from "../redux/reducers/ThongTinSinhVienReducers";

const DanhSachSinhVien = () => {
  const { dsSinhVien } = useSelector((state) => state.ThongTinSinhVienReducers);
  const dispatch = useDispatch();
  const [keyword, setKeyword] = useState("");

  const filterDsSinhVien = dsSinhVien.filter(
    (sv) =>
      sv.name.toLowerCase().includes(keyword.toLowerCase()) ||
      sv.email.toLowerCase().includes(keyword.toLowerCase()) ||
      sv.SDT.includes(keyword),
  );

  return (
    <div className="bg-white p-3 rounded shadow-sm">
      <div className="row mb-3">
        <div className="col-md-12">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Tìm kiếm"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </div>
      <table className="table table-bordered table-hover">
        <thead className="table-dark text-center">
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Số điện thoại</th>
            <th>Email</th>
            <td></td>
          </tr>
        </thead>
        <tbody>
          {filterDsSinhVien.map((sv) => (
            <tr
              key={sv.id}
              onClick={() => {
                const action = selectSinhVien(sv.id);
                dispatch(action);
              }}
              style={{ cursor: "pointer" }}
            >
              <td>{sv.id}</td>
              <td>{sv.name}</td>
              <td>{sv.SDT}</td>
              <td>{sv.email}</td>
              <td onClick={(e) => e.stopPropagation()}>
                <button
                  className="btn btn-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    const action = xoaSinhVien(sv.id);
                    dispatch(action);
                  }}
                >
                  Xoá
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DanhSachSinhVien;
