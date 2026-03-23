import { configureStore } from "@reduxjs/toolkit";
import ThongTinSinhVienReducers from "./reducers/ThongTinSinhVienReducers";

export const store = configureStore({
  reducer: {
    ThongTinSinhVienReducers,
  },
  
});
