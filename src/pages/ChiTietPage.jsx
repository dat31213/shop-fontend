// src/pages/ChiTietPage.jsx
import { useParams, useNavigate } from "react-router-dom"
// useParams — lấy tham số từ URL, ví dụ /san-pham/3 → id = "3"

const ChiTietPage = ({ danhSachSanPham, onThemVaoGio }) => {

  const { id } = useParams()
  // Lấy id từ URL — ví dụ URL là /san-pham/2 thì id = "2"

  const navigate = useNavigate()

  // Tìm sản phẩm có id khớp với URL
  // Phải dùng Number(id) vì id từ URL luôn là string "2", còn sp.id là number 2
  const sanPham = danhSachSanPham.find((sp) => sp.id === Number(id))

  // Nếu không tìm thấy sản phẩm
  if (!sanPham) {
    return (
      <div style={{ textAlign: "center", padding: "60px" }}>
        <p>Không tìm thấy sản phẩm</p>
        <button onClick={() => navigate("/")}>Về trang chủ</button>
      </div>
    )
  }

  return (
    <div style={styles.trang}>
      <button style={styles.btnQuayLai} onClick={() => navigate("/")}>
        ← Quay lại
      </button>

      <div style={styles.noiDung}>
        <img src={sanPham.hinhAnh} alt={sanPham.ten} style={styles.image} />

        <div style={styles.info}>
          <h2 style={styles.ten}>{sanPham.ten}</h2>
          <p style={styles.gia}>{sanPham.gia.toLocaleString("vi-VN")}đ</p>
          <p style={styles.moTa}>{sanPham.moTa}</p>
          <button
            style={styles.btnThem}
            onClick={() => {
              onThemVaoGio(sanPham)
              // Sau khi thêm → chuyển sang trang giỏ hàng
              navigate("/gio-hang")
            }}
          >
            🛒 Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  trang: { padding: "24px", maxWidth: "800px", margin: "0 auto" },
  btnQuayLai: {
    background: "none", border: "none",
    color: "#e44d26", cursor: "pointer",
    fontSize: "15px", marginBottom: "20px", padding: 0,
  },
  noiDung: { display: "flex", gap: "32px", flexWrap: "wrap" },
  image: { width: "320px", height: "280px", objectFit: "cover", borderRadius: "12px" },
  info: { flex: 1, minWidth: "200px" },
  ten: { fontSize: "24px", marginBottom: "12px" },
  gia: { fontSize: "28px", fontWeight: "700", color: "#e44d26", marginBottom: "16px" },
  moTa: { fontSize: "15px", color: "#666", marginBottom: "24px", lineHeight: "1.6" },
  btnThem: {
    padding: "12px 32px", background: "#e44d26",
    color: "white", border: "none",
    borderRadius: "8px", cursor: "pointer",
    fontSize: "16px", fontWeight: "600",
  },
}

export default ChiTietPage