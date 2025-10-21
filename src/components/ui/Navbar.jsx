import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(() => {
    const data = localStorage.getItem("auth");
    return data ? JSON.parse(data) : null;
  });

  // ✅ Escuchar cambios en localStorage en tiempo real
  useEffect(() => {
    const handleStorageChange = () => {
      const data = localStorage.getItem("auth");
      setUsuario(data ? JSON.parse(data) : null);
    };

    // Se ejecuta si otro componente (como Login) cambia el localStorage
    window.addEventListener("storage", handleStorageChange);

    // También lo llamamos una vez por si cambió antes del montaje
    handleStorageChange();

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // 🔹 Cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem("auth");
    setUsuario(null);
    navigate("/login");
  };

  // 🔹 Iniciar sesión
  const handleLogin = () => navigate("/login");

  return (
    <nav className="navbar bg-light shadow-sm px-4 d-flex justify-content-between align-items-center">
      <h5 className="m-0">Inscripciones - TP1</h5>

      <div>
        {usuario ? (
          <button onClick={handleLogout} className="btn btn-danger">
            Cerrar sesión
          </button>
        ) : (
          <button onClick={handleLogin} className="btn btn-primary">
            Iniciar sesión
          </button>
        )}
      </div>
    </nav>
  );
}
