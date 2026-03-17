// src/pages/AdminPage.jsx
import { useState, useEffect } from "react"

const AdminPage = ({ user }) => {
  const [sanPhams, setSanPhams] = useState([])
  const [dangSua, setDangSua] = useState(null)
  const [form, setForm] = useState({
    name: "", price: "", description: "", image: "", stock: ""
  })

  useEffect(() => { layDanhSach() }, [])

  const layDanhSach = async () => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products`)
    const data = await response.json()
    setSanPhams(data)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLuu = async () => {
    const token = localStorage.getItem("token")
    if (dangSua) {
      await fetch(`${import.meta.env.VITE_API_URL}/api/products${dangSua._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify(form),
      })
    } else {
      await fetch(`${import.meta.env.VITE_API_URL}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify(form),
      })
    }
    setForm({ name: "", price: "", description: "", image: "", stock: "" })
    setDangSua(null)
    layDanhSach()
  }

  const handleBatDauSua = (sp) => {
    setDangSua(sp)
    setForm({
      name: sp.name, price: sp.price,
      description: sp.description,
      image: sp.image, stock: sp.stock,
    })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleXoa = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa?")) return
    const token = localStorage.getItem("token")
    await fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` },
    })
    layDanhSach()
  }

  const handleHuy = () => {
    setDangSua(null)
    setForm({ name: "", price: "", description: "", image: "", stock: "" })
  }

  if (!user) {
    return (
      <div style={styles.thongBao}>
        <p>🔒 Bạn cần đăng nhập để vào trang này.</p>
      </div>
    )
  }

  if (user.role !== "admin") {
    return (
      <div style={styles.thongBao}>
        <p>⛔ Bạn không có quyền vào trang này!</p>
      </div>
    )
  }

  return (
    <div style={styles.trang}>

      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.tieuDe}>Quản lý sản phẩm</h2>
          <p style={styles.moTa}>{sanPhams.length} sản phẩm trong kho</p>
        </div>
      </div>

      <div style={styles.layout}>

        {/* CỘT TRÁI — Form */}
        <div style={styles.cotTrai}>
          <h3 style={styles.tieuDeForm}>
            {dangSua ? "✏️ Chỉnh sửa sản phẩm" : "➕ Thêm sản phẩm mới"}
          </h3>

          {dangSua && (
            <div style={styles.dangSuaBadge}>
              Đang sửa: <strong>{dangSua.name}</strong>
            </div>
          )}

          <div style={styles.nhom}>
            <label style={styles.label}>Tên sản phẩm</label>
            <input style={styles.input} name="name"
              value={form.name} onChange={handleChange}
              placeholder="VD: Áo thun trắng" />
          </div>

          <div style={styles.luoi2}>
            <div style={styles.nhom}>
              <label style={styles.label}>Giá (VNĐ)</label>
              <input style={styles.input} name="price" type="number"
                value={form.price} onChange={handleChange}
                placeholder="VD: 150000" />
            </div>
            <div style={styles.nhom}>
              <label style={styles.label}>Tồn kho</label>
              <input style={styles.input} name="stock" type="number"
                value={form.stock} onChange={handleChange}
                placeholder="VD: 100" />
            </div>
          </div>

          <div style={styles.nhom}>
            <label style={styles.label}>Link hình ảnh</label>
            <input style={styles.input} name="image"
              value={form.image} onChange={handleChange}
              placeholder="https://..." />
          </div>

          {/* Preview ảnh nếu có */}
          {form.image && (
            <img src={form.image} alt="preview"
              style={styles.preview}
              onError={(e) => e.target.style.display = "none"}
            />
          )}

          <div style={styles.nhom}>
            <label style={styles.label}>Mô tả</label>
            <textarea style={{ ...styles.input, height: "80px", resize: "vertical" }}
              name="description" value={form.description}
              onChange={handleChange} placeholder="Mô tả ngắn về sản phẩm..." />
          </div>

          <div style={styles.nhomNut}>
            <button style={styles.btnLuu} onClick={handleLuu}>
              {dangSua ? "Lưu thay đổi" : "Thêm sản phẩm"}
            </button>
            {dangSua && (
              <button style={styles.btnHuy} onClick={handleHuy}>
                Hủy
              </button>
            )}
          </div>
        </div>

        {/* CỘT PHẢI — Danh sách */}
        <div style={styles.cotPhai}>
          <h3 style={styles.tieuDeForm}>Danh sách sản phẩm</h3>

          {sanPhams.length === 0 ? (
            <p style={{ color: "#999", fontSize: "14px" }}>Chưa có sản phẩm nào.</p>
          ) : (
            <div style={styles.danhSach}>
              {sanPhams.map((sp) => (
                <div key={sp._id} style={styles.dong}>
                  <img src={sp.image} alt={sp.name} style={styles.hinh} />
                  <div style={styles.thongTin}>
                    <p style={styles.tenSP}>{sp.name}</p>
                    <p style={styles.giaSP}>{Number(sp.price).toLocaleString("vi-VN")}đ</p>
                    <p style={styles.tonKho}>Tồn kho: {sp.stock}</p>
                  </div>
                  <div style={styles.nhomNutSP}>
                    <button style={styles.btnSua} onClick={() => handleBatDauSua(sp)}>
                      Sửa
                    </button>
                    <button style={styles.btnXoa} onClick={() => handleXoa(sp._id)}>
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

const styles = {
  trang: { padding: "40px", maxWidth: "1100px", margin: "0 auto" },
  thongBao: { padding: "60px", textAlign: "center", fontSize: "16px", color: "#555" },
  header: { marginBottom: "32px" },
  tieuDe: { fontSize: "24px", fontWeight: "700", marginBottom: "4px" },
  moTa: { color: "#999", fontSize: "14px" },
  layout: { display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap" },
  cotTrai: {
    width: "360px", background: "white",
    padding: "24px", borderRadius: "10px",
    border: "1px solid #eee", position: "sticky", top: "80px",
  },
  cotPhai: { flex: 1, minWidth: "300px" },
  tieuDeForm: { fontSize: "15px", fontWeight: "600", marginBottom: "20px", color: "#1a1a1a" },
  dangSuaBadge: {
    background: "#fffbeb", border: "1px solid #f59e0b",
    borderRadius: "6px", padding: "8px 12px",
    fontSize: "13px", color: "#92400e", marginBottom: "16px",
  },
  nhom: { marginBottom: "14px" },
  luoi2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  label: { display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "500", color: "#444" },
  input: {
    width: "100%", padding: "10px 12px",
    border: "1px solid #e0e0e0", borderRadius: "6px",
    fontSize: "14px", boxSizing: "border-box", outline: "none",
  },
  preview: {
    width: "100%", height: "140px", objectFit: "cover",
    borderRadius: "8px", marginBottom: "14px",
    border: "1px solid #eee",
  },
  nhomNut: { display: "flex", gap: "10px", marginTop: "4px" },
  btnLuu: {
    flex: 1, padding: "11px",
    background: "#1a1a1a", color: "white",
    border: "none", borderRadius: "6px",
    cursor: "pointer", fontSize: "14px", fontWeight: "600",
  },
  btnHuy: {
    padding: "11px 20px", background: "white",
    color: "#555", border: "1px solid #ddd",
    borderRadius: "6px", cursor: "pointer", fontSize: "14px",
  },
  danhSach: { display: "flex", flexDirection: "column", gap: "10px" },
  dong: {
    display: "flex", alignItems: "center", gap: "14px",
    background: "white", padding: "14px",
    borderRadius: "10px", border: "1px solid #eee",
  },
  hinh: { width: "64px", height: "64px", objectFit: "cover", borderRadius: "8px", flexShrink: 0 },
  thongTin: { flex: 1 },
  tenSP: { fontWeight: "600", fontSize: "14px", marginBottom: "3px" },
  giaSP: { fontSize: "14px", color: "#1a1a1a", fontWeight: "500", marginBottom: "2px" },
  tonKho: { fontSize: "12px", color: "#999" },
  nhomNutSP: { display: "flex", gap: "6px", flexShrink: 0 },
  btnSua: {
    padding: "6px 14px", background: "#f5f5f5",
    color: "#1a1a1a", border: "1px solid #e0e0e0",
    borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: "500",
  },
  btnXoa: {
    padding: "6px 14px", background: "white",
    color: "#dc2626", border: "1px solid #fca5a5",
    borderRadius: "6px", cursor: "pointer", fontSize: "13px",
  },
}

export default AdminPage