import { createRoot } from "react-dom/client";
import "./assets/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ThongTinSinhVien from "./pages/ThongTinSinhVien";
import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <Routes>
        <Route path="" element={<ThongTinSinhVien />}></Route>
      </Routes>
    </Provider>
  </BrowserRouter>,
);
