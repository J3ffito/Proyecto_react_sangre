import { useState } from "react";
import VerUsuarios from "./VerUsuarios";
import Calendario from "./Calendario";
import Historial from "./Historial";

function Home({ usuario, setUsuarioLogeado }) {
  const [pantalla, setPantalla] = useState("inicio");

  return (
    <div className="app-wrapper centered-page">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 className="card-title">Bienvenido, {usuario.nombres}</h2>
            <p className="text-muted">Selecciona una acción para continuar</p>
          </div>
          <div>
            <button className="btn btn-secondary" onClick={() => setUsuarioLogeado(null)}>Cerrar Sesión</button>
          </div>
        </div>

        <hr />

        <div className="menu-botones" style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
          <button className="btn btn-primary" onClick={() => setPantalla("usuarios")}>Ver Usuarios</button>
          <button className="btn btn-primary" onClick={() => setPantalla("calendario")}>Agendar Cita</button>
          <button className="btn btn-primary" onClick={() => setPantalla("historial")}>Historial</button>
        </div>

        <div>
          {pantalla === "usuarios" && <VerUsuarios />}
          {pantalla === "calendario" && <Calendario usuario={usuario} />}
          {pantalla === "historial" && <Historial usuario={usuario} />}
          {pantalla === "inicio" && (
            <div className="text-muted">Aquí puedes ver tus próximas citas, historial y gestionar usuarios.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
