// src/pages/CheckoutPage.jsx
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const CheckoutPage = ({ gioHang, onXoaGioHang }) => {
  const navigate = useNavigate()

  const [thongTin, setThongTin] = useState({
    hoTen: "",
    soDienThoai: "",
    diaChi: "",
  })

  const handleChange = (e) => {
    setThongTin({ ...thongTin, [e.target.name]: e.target.value })
  }

  const tongTien = gioHang.reduce(
    (tong, item) => tong + item.gia * item.soLuong, 0
  )

  const handleDatHang = () => {
    if (!thongTin.hoTen || !thongTin.soDienThoai || !thongTin.diaChi) {
      alert("Vui lòng điền đầy đủ thông tin!")
      return
    }
    onXoaGioHang()
    alert("Đặt hàng thành công! 🎉")
    navigate("/")
  }

  return (
    <div style={styles.trang}>

      {/* Breadcrumb */}
      <p style={styles.breadcrumb}>
        <span onClick={() => navigate("/")} style={styles.breadcrumbLink}>Trang chủ</span>
        {" → "}
        <span onClick={() => navigate("/gio-hang")} style={styles.breadcrumbLink}>Giỏ hàng</span>
        {" → "}
        <span style={{ color: "#1a1a1a" }}>Thanh toán</span>
      </p>

      <h2 style={styles.tieuDe}>Thanh toán</h2>

      <div style={styles.layout}>

        {/* CỘT TRÁI — Thông tin giao hàng */}
        <div style={styles.cotTrai}>
          <h3 style={styles.tieuDeNho}>Thông tin giao hàng</h3>

          <div style={styles.nhom}>
            <label style={styles.label}>Họ và tên</label>
            <input
              style={styles.input}
              name="hoTen"
              value={thongTin.hoTen}
              onChange={handleChange}
              placeholder="Nguyễn Văn A"
            />
          </div>

          <div style={styles.nhom}>
            <label style={styles.label}>Số điện thoại</label>
            <input
              style={styles.input}
              name="soDienThoai"
              value={thongTin.soDienThoai}
              onChange={handleChange}
              placeholder="0901234567"
            />
          </div>

          <div style={styles.nhom}>
            <label style={styles.label}>Địa chỉ giao hàng</label>
            <textarea
              style={{ ...styles.input, height: "90px", resize: "vertical" }}
              name="diaChi"
              value={thongTin.diaChi}
              onChange={handleChange}
              placeholder="Số nhà, đường, phường, quận, thành phố"
            />
          </div>

          {/* Phương thức thanh toán */}
          <h3 style={{ ...styles.tieuDeNho, marginTop: "8px" }}>Phương thức thanh toán</h3>
          <div style={styles.thanhToan}>
            <span style={styles.thanhToanIcon}>💵</span>
            <span style={{ fontSize: "14px", fontWeight: "500" }}>Thanh toán khi nhận hàng (COD)</span>
          </div>
        </div>

        {/* CỘT PHẢI — Tóm tắt đơn hàng */}
        <div style={styles.cotPhai}>
          <h3 style={styles.tieuDeNho}>Đơn hàng ({gioHang.length} sản phẩm)</h3>

          <div style={styles.danhSach}>
            {gioHang.map((item) => (
              <div key={item.id} style={styles.dongSP}>
                <img src={item.hinhAnh} alt={item.ten} style={styles.hinh} />
                <div style={{ flex: 1 }}>
                  <p style={styles.tenSP}>{item.ten}</p>
                  <p style={styles.soLuong}>x{item.soLuong}</p>
                </div>
                <span style={styles.giaSP}>
                  {(item.gia * item.soLuong).toLocaleString("vi-VN")}đ
                </span>
              </div>
            ))}
          </div>

          <hr style={styles.duongKe} />

          <div style={styles.dongTong}>
            <span>Tạm tính</span>
            <span>{tongTien.toLocaleString("vi-VN")}đ</span>
          </div>
          <div style={styles.dongTong}>
            <span>Vận chuyển</span>
            <span style={{ color: "green" }}>Miễn phí</span>
          </div>

          <hr style={styles.duongKe} />

          <div style={{ ...styles.dongTong, fontWeight: "700", fontSize: "16px" }}>
            <span>Tổng cộng</span>
            <span>{tongTien.toLocaleString("vi-VN")}đ</span>
          </div>

          <button style={styles.btnDat} onClick={handleDatHang}>
            Xác nhận đặt hàng
          </button>

          <button style={styles.btnQuay} onClick={() => navigate("/gio-hang")}>
            ← Quay lại giỏ hàng
          </button>
        </div>

      </div>
    </div>
  )
}

const styles = {
  trang: { padding: "40px", maxWidth: "1000px", margin: "0 auto" },
  breadcrumb: { fontSize: "13px", color: "#999", marginBottom: "20px" },
  breadcrumbLink: { cursor: "pointer", color: "#999" },
  tieuDe: { fontSize: "22px", fontWeight: "600", marginBottom: "28px" },
  tieuDeNho: { fontSize: "15px", fontWeight: "600", marginBottom: "16px", color: "#1a1a1a" },
  layout: { display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap" },
  cotTrai: {
    flex: 1, minWidth: "300px", background: "white",
    padding: "24px", borderRadius: "10px", border: "1px solid #eee",
  },
  cotPhai: {
    width: "320px", background: "white",
    padding: "24px", borderRadius: "10px", border: "1px solid #eee",
  },
  nhom: { marginBottom: "16px" },
  label: { display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "500", color: "#444" },
  input: {
    width: "100%", padding: "11px 14px",
    border: "1px solid #e0e0e0", borderRadius: "6px",
    fontSize: "14px", boxSizing: "border-box", outline: "none",
  },
  thanhToan: {
    display: "flex", alignItems: "center", gap: "12px",
    padding: "14px", border: "2px solid #1a1a1a",
    borderRadius: "8px", background: "#fafafa",
  },
  thanhToanIcon: { fontSize: "20px" },
  danhSach: { display: "flex", flexDirection: "column", gap: "12px", marginBottom: "16px" },
  dongSP: { display: "flex", alignItems: "center", gap: "12px" },
  hinh: { width: "50px", height: "50px", objectFit: "cover", borderRadius: "6px" },
  tenSP: { fontSize: "13px", fontWeight: "500", marginBottom: "2px" },
  soLuong: { fontSize: "12px", color: "#999" },
  giaSP: { fontSize: "13px", fontWeight: "600" },
  duongKe: { margin: "12px 0", borderColor: "#eee" },
  dongTong: {
    display: "flex", justifyContent: "space-between",
    fontSize: "14px", marginBottom: "8px", color: "#555",
  },
  btnDat: {
    width: "100%", padding: "13px",
    background: "#1a1a1a", color: "white",
    border: "none", borderRadius: "6px",
    cursor: "pointer", fontSize: "14px",
    fontWeight: "600", marginTop: "16px",
    marginBottom: "8px",
  },
  btnQuay: {
    width: "100%", padding: "11px",
    background: "white", color: "#555",
    border: "1px solid #ddd", borderRadius: "6px",
    cursor: "pointer", fontSize: "13px",
  },
}

export default CheckoutPage