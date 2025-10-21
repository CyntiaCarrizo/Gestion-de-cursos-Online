import { Navigate } from "react-router-dom";

export default function RouterProtect({ children }) {
  const session = JSON.parse(localStorage.getItem("session"));
  if (!session || !session.isLogged) {
    return <Navigate to="/" replace />;
  }
  return children;
}
