import { useNavigate } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.bar}>
      <div style={styles.brand} onClick={() => navigate("/home")}>
        🌿 LeafART
      </div>

      <button style={styles.logout} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  bar: {
    position: "fixed",        // stick to viewport edges
    top: 0,
    left: 0,
    right: 0,
    height: 64,
    padding: "0 10px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    borderRadius: 0,          // remove rounding so it touches edges
    zIndex: 1000,
  },
  brand: {
    fontSize: 20,
    fontWeight: 700,
    cursor: "pointer",
    color: "#166534",
  },
  logout: {
    background: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    width:150,
  },
};

