import { useNavigate } from "react-router-dom"

const GioHangPage = ({ gioHang, onXoaKhoiGio }) => {
  const navigate = useNavigate()

  const tongTien = gioHang.reduce(
    (tong, item) => tong + item.gia * item.soLuong, 0
  )

  if (gioHang.length === 0) {
    return (
      <div style={styles.trang}>
        <div style={styles.trong}>
          <p style={styles.trongIcon}>🛍️</p>
          <h3 style={styles.trongTieuDe}>Giỏ hàng trống</h3>
          <p style={styles.trongMoTa}>Bạn chưa thêm sản phẩm nào vào giỏ</p>
          <button style={styles.btnTiepTuc} onClick={() => navigate("/")}>
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.trang}>
      <h2 style={styles.tieuDe}>Giỏ hàng ({gioHang.length} sản phẩm)</h2>

      <div style={styles.layout}>
        {/* Danh sách sản phẩm */}
        <div style={styles.danhSach}>
          {gioHang.map((item) => (
            <div key={item.id} style={styles.item}>
              <img src={item.hinhAnh} alt={item.ten} style={styles.hinh} />
              <div style={styles.info}>
                <p style={styles.ten}>{item.ten}</p>
                <p style={styles.donGia}>{item.gia.toLocaleString("vi-VN")}đ / sản phẩm</p>
                <p style={styles.soLuong}>Số lượng: {item.soLuong}</p>
              </div>
              <div style={styles.benPhai}>
                <p style={styles.thanhTien}>
                  {(item.gia * item.soLuong).toLocaleString("vi-VN")}đ
                </p>
                <button style={styles.btnXoa} onClick={() => onXoaKhoiGio(item.id)}>
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Tổng kết */}
        <div style={styles.tongKet}>
          <h3 style={styles.tongKetTieuDe}>Tóm tắt đơn hàng</h3>
          <div style={styles.dongTong}>
            <span>Tạm tính</span>
            <span>{tongTien.toLocaleString("vi-VN")}đ</span>
          </div>
          <div style={styles.dongTong}>
            <span>Phí vận chuyển</span>
            <span style={{ color: "green" }}>Miễn phí</span>
          </div>
          <hr style={styles.duongKe} />
          <div style={{ ...styles.dongTong, fontWeight: "700", fontSize: "16px" }}>
            <span>Tổng cộng</span>
            <span>{tongTien.toLocaleString("vi-VN")}đ</span>
          </div>
          <button style={styles.btnDatHang} onClick={() => navigate("/checkout")}>
            Tiến hành đặt hàng
          </button>
          <button style={styles.btnTiep} onClick={() => navigate("/")}>
            ← Tiếp tục mua sắm
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  trang: { padding: "40px", maxWidth: "1000px", margin: "0 auto" },
  tieuDe: { fontSize: "22px", fontWeight: "600", marginBottom: "28px" },
  trong: { textAlign: "center", padding: "80px 0" },
  trongIcon: { fontSize: "56px", marginBottom: "16px" },
  trongTieuDe: { fontSize: "20px", fontWeight: "600", marginBottom: "8px" },
  trongMoTa: { color: "#888", marginBottom: "24px" },
  btnTiepTuc: {
    padding: "12px 28px", background: "#1a1a1a",
    color: "white", border: "none", borderRadius: "6px",
    cursor: "pointer", fontSize: "14px", fontWeight: "500",
  },
  layout: { display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap" },
  danhSach: { flex: 1, minWidth: "300px", display: "flex", flexDirection: "column", gap: "12px" },
  item: {
    display: "flex", alignItems: "center", gap: "16px",
    background: "white", borderRadius: "10px",
    padding: "16px", border: "1px solid #eee",
  },
  hinh: { width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px" },
  info: { flex: 1 },
  ten: { fontWeight: "600", marginBottom: "4px", fontSize: "15px" },
  donGia: { color: "#999", fontSize: "13px", marginBottom: "4px" },
  soLuong: { fontSize: "13px", color: "#555" },
  benPhai: { textAlign: "right" },
  thanhTien: { fontWeight: "700", fontSize: "15px", marginBottom: "8px" },
  btnXoa: {
    padding: "4px 12px", background: "white",
    color: "#999", border: "1px solid #ddd",
    borderRadius: "4px", cursor: "pointer", fontSize: "12px",
  },
  tongKet: {
    width: "280px", background: "white",
    padding: "20px", borderRadius: "10px",
    border: "1px solid #eee",
  },
  tongKetTieuDe: { fontSize: "16px", fontWeight: "600", marginBottom: "16px" },
  dongTong: {
    display: "flex", justifyContent: "space-between",
    fontSize: "14px", marginBottom: "10px", color: "#555",
  },
  duongKe: { margin: "12px 0", borderColor: "#eee" },
  btnDatHang: {
    width: "100%", padding: "12px",
    background: "#1a1a1a", color: "white",
    border: "none", borderRadius: "6px",
    cursor: "pointer", fontSize: "14px",
    fontWeight: "600", marginTop: "16px",
    marginBottom: "8px",
  },
  btnTiep: {
    width: "100%", padding: "10px",
    background: "white", color: "#555",
    border: "1px solid #ddd", borderRadius: "6px",
    cursor: "pointer", fontSize: "13px",
  },
}

export default GioHangPage