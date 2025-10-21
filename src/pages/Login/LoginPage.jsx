import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AlertMessage from "../../components/common/AlertMessage";
import { Container, Form, Button, Card } from "react-bootstrap";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleLogin = (e) => {
    e.preventDefault();

    // Usuario simulado
    const admin = {
      email: "admin@academy.com",
      password: "admin123",
    };

    if (email === admin.email && password === admin.password) {
      localStorage.setItem(
        "session",
        JSON.stringify({ isLogged: true, user: email, role: "admin" })
      );
      setMessage({ type: "success", text: "Inicio de sesión exitoso ✅" });
      setTimeout(() => navigate("/dashboard"), 1000);
    } else {
      setMessage({ type: "danger", text: "Credenciales incorrectas ❌" });
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "25rem" }} className="shadow-lg p-4">
        <h3 className="text-center mb-3">Login - Admin</h3>
        {message.text && <AlertMessage type={message.type} text={message.text} />}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              placeholder="admin@academy.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="admin123"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Ingresar
          </Button>
        </Form>
      </Card>
    </Container>
  );
}
