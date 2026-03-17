import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import ProductCard from "../components/ProductCard"

const TrangChuPage = ({ onThemVaoGio }) => {
  const navigate = useNavigate()
  const [sanPhams, setSanPhams] = useState([])
  const [dangTai, setDangTai] = useState(true)

  useEffect(() => {
    const laySanPham = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products`)
        const data = await response.json()
        setSanPhams(data)
      } catch (error) {
        console.log("Lỗi lấy sản phẩm:", error)
      } finally {
        setDangTai(false)
      }
    }
    laySanPham()
  }, [])

  return (
    <div>
      {/* Hero banner */}
      <div style={styles.hero}>
        <p style={styles.heroNho}>BỘ SƯU TẬP MỚI</p>
        <h1 style={styles.heroTieuDe}>Phong cách của bạn,<br />câu chuyện của bạn</h1>
        <button style={styles.heroBtn} onClick={() => {
          document.getElementById("san-pham").scrollIntoView({ behavior: "smooth" })
        }}>
          Khám phá ngay
        </button>
      </div>

      {/* Danh sách sản phẩm */}
      <div style={styles.trang} id="san-pham">
        <h2 style={styles.tieuDe}>Sản phẩm nổi bật</h2>

        {dangTai ? (
          <p style={styles.thongBao}>Đang tải sản phẩm...</p>
        ) : sanPhams.length === 0 ? (
          <p style={styles.thongBao}>Chưa có sản phẩm nào.</p>
        ) : (
          <div style={styles.luoi}>
            {sanPhams.map((sp) => (
              <ProductCard
                key={sp._id}
                ten={sp.name}
                gia={sp.price}
                moTa={sp.description}
                hinhAnh={sp.image}
                onThemVaoGio={() => onThemVaoGio({
                  id: sp._id,
                  ten: sp.name,
                  gia: sp.price,
                  hinhAnh: sp.image,
                })}
                onXemChiTiet={() => navigate(`/san-pham/${sp._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  hero: {
    background: "#1a1a1a",
    color: "white",
    padding: "80px 40px",
    textAlign: "center",
  },
  heroNho: {
    fontSize: "12px",
    letterSpacing: "4px",
    marginBottom: "16px",
    color: "#aaa",
  },
  heroTieuDe: {
    fontSize: "42px",
    fontWeight: "700",
    lineHeight: "1.3",
    marginBottom: "28px",
  },
  heroBtn: {
    padding: "14px 32px",
    background: "white",
    color: "#1a1a1a",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    letterSpacing: "1px",
  },
  trang: {
    padding: "48px 40px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  tieuDe: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "28px",
    color: "#1a1a1a",
  },
  thongBao: { color: "#888", padding: "20px 0" },
  luoi: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "24px",
  },
}

export default TrangChuPage