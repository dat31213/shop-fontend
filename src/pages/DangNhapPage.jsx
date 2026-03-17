// src/pages/DangNhapPage.jsx
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

const DangNhapPage = ({ onDangNhapThanhCong }) => {
  const navigate = useNavigate()
  const [thongTin, setThongTin] = useState({ email: "", password: "" })
  const [loi, setLoi] = useState("")
  const [dangGui, setDangGui] = useState(false)

  const handleChange = (e) => {
    setThongTin({ ...thongTin, [e.target.name]: e.target.value })
  }

  const handleDangNhap = async () => {
    setLoi("")
    setDangGui(true)
    try {
      const response = await fetch("http://localhost:5000/api/auth/dang-nhap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(thongTin),
      })
      const data = await response.json()
      if (!response.ok) { setLoi(data.message); return }
      localStorage.removeItem("gioHang")  
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      onDangNhapThanhCong(data.user)
      navigate("/")
    } catch (error) {
      setLoi("Không kết nối được server!")
    } finally {
      setDangGui(false)
    }
  }

  return (
    <div style={styles.trang}>
      <div style={styles.hop}>

        <div style={styles.dieuHuong}>
          <Link to="/dang-nhap" style={{ ...styles.tab, ...styles.tabActive }}>Đăng nhập</Link>
          <Link to="/dang-ky" style={styles.tab}>Đăng ký</Link>
        </div>

        <h2 style={styles.tieuDe}>Chào mừng trở lại</h2>
        <p style={styles.moTa}>Đăng nhập để tiếp tục mua sắm</p>

        {loi && <p style={styles.loi}>{loi}</p>}

        <div style={styles.nhom}>
          <label style={styles.label}>Email</label>
          <input style={styles.input} type="email" name="email"
            placeholder="example@gmail.com"
            value={thongTin.email} onChange={handleChange} />
        </div>

        <div style={styles.nhom}>
          <label style={styles.label}>Mật khẩu</label>
          <input style={styles.input} type="password" name="password"
            placeholder="Tối thiểu 6 ký tự"
            value={thongTin.password} onChange={handleChange} />
        </div>

        <button style={styles.btn} onClick={handleDangNhap} disabled={dangGui}>
          {dangGui ? "Đang xử lý..." : "Đăng nhập"}
        </button>

        <p style={styles.link}>
          Chưa có tài khoản? <Link to="/dang-ky" style={styles.linkText}>Đăng ký ngay</Link>
        </p>

      </div>
    </div>
  )
}

const styles = {
  trang: {
    minHeight: "85vh", display: "flex",
    alignItems: "center", justifyContent: "center",
    background: "#f5f5f5",
  },
  hop: {
    width: "400px", background: "white",
    padding: "36px", borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
  dieuHuong: {
    display: "flex", gap: "0",
    marginBottom: "28px",
    borderBottom: "1px solid #eee",
  },
  tab: {
    flex: 1, textAlign: "center",
    padding: "10px", fontSize: "14px",
    fontWeight: "500", color: "#999",
    textDecoration: "none",
    borderBottom: "2px solid transparent",
    marginBottom: "-1px",
  },
  tabActive: {
    color: "#1a1a1a",
    borderBottom: "2px solid #1a1a1a",
  },
  tieuDe: { fontSize: "22px", fontWeight: "700", marginBottom: "6px" },
  moTa: { color: "#999", fontSize: "14px", marginBottom: "24px" },
  loi: {
    background: "#fff5f5", color: "#e53e3e",
    padding: "10px 12px", borderRadius: "6px",
    marginBottom: "16px", fontSize: "13px",
    border: "1px solid #fed7d7",
  },
  nhom: { marginBottom: "16px" },
  label: { display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "500", color: "#444" },
  input: {
    width: "100%", padding: "11px 14px",
    border: "1px solid #e0e0e0", borderRadius: "6px",
    fontSize: "14px", boxSizing: "border-box",
    outline: "none", transition: "border 0.2s",
  },
  btn: {
    width: "100%", padding: "12px",
    background: "#1a1a1a", color: "white",
    border: "none", borderRadius: "6px",
    cursor: "pointer", fontSize: "14px",
    fontWeight: "600", marginTop: "8px",
  },
  link: { textAlign: "center", marginTop: "16px", fontSize: "13px", color: "#888" },
  linkText: { color: "#1a1a1a", fontWeight: "600", textDecoration: "none" },
}

export default DangNhapPage