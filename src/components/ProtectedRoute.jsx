import { Navigate } from "react-router-dom";
import TopBar from "./TopBar";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" />;

  return (
    <>
      <TopBar />
      <div style={{ paddingTop: 80 }}>
        {children}
      </div>
    </>
  );
}
