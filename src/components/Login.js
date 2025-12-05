import { useState } from "react";
import CrearUsuario from "./CrearUsuario";
import RecuperarPassword from "./RecuperarPassword";

function Login({ setUsuarioLogeado }) {
  const [documento, setDocumento] = useState("");
  const [password, setPassword] = useState("");
  const [pantalla, setPantalla] = useState("login");

  const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const usuario = usuariosGuardados.find(
      u => u.documento === documento && u.password === password
    );

    if (usuario) {
      setUsuarioLogeado(usuario);
    } else {
      alert("Documento o contraseña incorrectos");
    }
  };

  if (pantalla === "crear") {
    return <CrearUsuario volver={() => setPantalla("login")} />;
  }

  if (pantalla === "recuperar") {
    return <RecuperarPassword volver={() => setPantalla("login")} />;
  }

  return (
    <div className="app-wrapper centered-page">
      <div className="form-container" style={{ maxWidth: 420 }}>
        <h2 className="card-title">Iniciar Sesión</h2>

        <form onSubmit={handleSubmit} aria-label="Formulario de inicio de sesión">
          <label htmlFor="documento" className="text-muted">Documento</label>
          <input
            id="documento"
            type="text"
            placeholder="Ingresa tu documento"
            value={documento}
            onChange={e => setDocumento(e.target.value)}
            required
            aria-required="true"
          />

          <label htmlFor="password" className="text-muted">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            aria-required="true"
          />

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Ingresar</button>
        </form>

        <hr />

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary" onClick={() => setPantalla("crear")} style={{ flex: 1 }}>Crear Usuario</button>
          <button className="btn btn-secondary" onClick={() => setPantalla("recuperar")} style={{ flex: 1 }}>Recordar</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
