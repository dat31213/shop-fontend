import { Link, useNavigate } from "react-router-dom"

const Navbar = ({ tongSoLuong, user, onDangXuat }) => {
  const navigate = useNavigate()

  const handleDangXuat = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    localStorage.removeItem("gioHang")
    onDangXuat()
    navigate("/")
  }

  return (
    <header style={styles.header}>
      <Link to="/" style={styles.logo}>
        SHOP
      </Link>

      <div style={styles.benPhai}>
        {user ? (
          <>
            {user.role === "admin" && (
              <Link to="/admin" style={styles.linkAdmin}>
                Quản lý
              </Link>
            )}
            <span style={styles.tenUser}>{user.name}</span>
            <button style={styles.btnDangXuat} onClick={handleDangXuat}>
              Đăng xuất
            </button>
          </>
        ) : (
          <Link to="/dang-nhap" style={styles.btnDangNhap}>
            Đăng nhập
          </Link>
        )}

        <Link to="/gio-hang" style={styles.gioHang}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {tongSoLuong > 0 && (
            <span style={styles.badge}>{tongSoLuong}</span>
          )}
        </Link>
      </div>
    </header>
  )
}

const styles = {
  header: {
    background: "#fff",
    padding: "0 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "60px",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    color: "#1a1a1a",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "700",
    letterSpacing: "3px",
  },
  benPhai: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  tenUser: {
    fontSize: "14px",
    color: "#555",
    fontWeight: "500",
  },
  linkAdmin: {
    fontSize: "14px",
    color: "#1a1a1a",
    textDecoration: "none",
    fontWeight: "500",
    borderBottom: "1px solid #1a1a1a",
  },
  btnDangXuat: {
    padding: "7px 16px",
    background: "transparent",
    color: "#1a1a1a",
    border: "1px solid #ddd",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },
  btnDangNhap: {
    padding: "7px 16px",
    background: "#1a1a1a",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "500",
  },
  gioHang: {
    color: "#1a1a1a",
    textDecoration: "none",
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    background: "#e44d26",
    color: "white",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: "700",
  },
}

export default Navbar