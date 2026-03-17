// src/App.jsx
import { useState, useEffect } from "react"
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import TrangChuPage from "./pages/TrangChuPage"
import GioHangPage from "./pages/GioHangPage"
import ChiTietPage from "./pages/ChiTietPage"
import CheckoutPage from "./pages/CheckoutPage" 
import DangNhapPage from "./pages/DangNhapPage"
import DangKyPage from "./pages/DangKyPage"
import AdminPage from "./pages/AdminPage"

function App() {
  const [gioHang, setGioHang] = useState(() => {
    const saved = localStorage.getItem("gioHang")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("gioHang", JSON.stringify(gioHang))
  }, [gioHang])

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user")
    return saved ? JSON.parse(saved) : null
  })

  // Hàm thêm vào giỏ — giống TrangChuPage cũ
  const themVaoGio = (sanPham) => {
    const daCoTrongGio = gioHang.find((item) => item.id === sanPham.id)
    if (daCoTrongGio) {
      setGioHang(gioHang.map((item) =>
        item.id === sanPham.id
          ? { ...item, soLuong: item.soLuong + 1 }
          : item
      ))
    } else {
      setGioHang([...gioHang, { ...sanPham, soLuong: 1 }])
    }
  }

  // Hàm xóa khỏi giỏ — dùng filter giữ lại những item KHÁC id cần xóa
  const xoaKhoiGio = (id) => {
    setGioHang(gioHang.filter((item) => item.id !== id))
  }
  // Hàm xóa giỏ hàng
  const xoaGioHang = () => {
    setGioHang([])  // đặt giỏ hàng về rỗng
  }

  // Lưu thônng tin user sau khi đăng nhập hoặc đăng ký thành công
  const luuThongTinUser = (thongTinUser) => {
    setUser(thongTinUser)
  }
  // Hàm đăng xuất
  const dangXuat = () => {
   setUser(null)  // xóa user khỏi state → Navbar tự cập nhật
  }
  // Tổng số lượng — truyền xuống Navbar để hiện badge
  const tongSoLuong = gioHang.reduce((tong, item) => tong + item.soLuong, 0)

  return (
    // BrowserRouter — bọc toàn bộ app, kích hoạt tính năng Router
    <BrowserRouter>
      <Navbar 
      tongSoLuong={tongSoLuong}
      user={user}              
      onDangXuat={dangXuat} />

      {/* Routes — nơi khai báo các trang */}
      <Routes>

        {/* Trang chủ — URL: / */}
        <Route
          path="/"
          element={
            <TrangChuPage
              onThemVaoGio={themVaoGio}
            />
          }
        />

        {/* Trang giỏ hàng — URL: /gio-hang */}
        <Route
          path="/gio-hang"
          element={
            <GioHangPage
              gioHang={gioHang}
              onXoaKhoiGio={xoaKhoiGio}
            />
          }
        />

        {/* Trang chi tiết — URL: /san-pham/1, /san-pham/2... */}
        {/* :id — phần thay đổi theo từng sản phẩm */}
        <Route
          path="/san-pham/:id"
          element={
            <ChiTietPage
              onThemVaoGio={themVaoGio}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <CheckoutPage
              gioHang={gioHang}  
              onXoaGioHang={xoaGioHang} 
            />
          }
        />
        <Route
          path="/dang-nhap"
          element={
            <DangNhapPage
              onDangNhapThanhCong={luuThongTinUser}
            />
          }
        />

        <Route
          path="/dang-ky"
          element={
            <DangKyPage
              onDangNhapThanhCong={luuThongTinUser}
            />
          }
        />

        <Route
          path="/admin"
          element={
            <AdminPage user={user} />
          }
        />


      </Routes>
    </BrowserRouter>
  )
}

export default App