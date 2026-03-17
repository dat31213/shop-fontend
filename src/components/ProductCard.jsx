const ProductCard = ({ ten, gia, hinhAnh, moTa, onThemVaoGio, onXemChiTiet }) => {
  return (
    <div style={styles.card}>
      <div style={styles.hinhWrapper} onClick={onXemChiTiet}>
        <img src={hinhAnh} alt={ten} style={styles.hinh} />
        <div style={styles.overlay}>
          <span style={styles.xemChiTiet}>Xem chi tiết</span>
        </div>
      </div>

      <div style={styles.info}>
        <h3 style={styles.ten}>{ten}</h3>
        <p style={styles.moTa}>{moTa}</p>
        <div style={styles.duoi}>
          <span style={styles.gia}>{gia.toLocaleString("vi-VN")}đ</span>
          <button style={styles.btn} onClick={onThemVaoGio}>
            + Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  hinhWrapper: {
    position: "relative",
    cursor: "pointer",
    overflow: "hidden",
  },
  hinh: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.3s",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0,
    transition: "opacity 0.3s",
  },
  xemChiTiet: {
    color: "white",
    fontSize: "13px",
    fontWeight: "600",
    letterSpacing: "1px",
    border: "1px solid white",
    padding: "8px 16px",
    borderRadius: "4px",
  },
  info: { padding: "14px" },
  ten: {
    fontSize: "15px",
    fontWeight: "600",
    marginBottom: "4px",
    color: "#1a1a1a",
  },
  moTa: {
    fontSize: "13px",
    color: "#999",
    marginBottom: "12px",
  },
  duoi: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  gia: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1a1a1a",
  },
  btn: {
    padding: "7px 12px",
    background: "#1a1a1a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "500",
  },
}

export default ProductCard