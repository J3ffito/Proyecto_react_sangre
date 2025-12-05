import { useState } from "react";

function CrearUsuario({ volver }) {
  const [form, setForm] = useState({
    nombres: "",
    edad: "",
    fecha: "",
    grupo: "",
    rh: "",
    documento: "",
    password: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardarUsuario = (e) => {
    e.preventDefault();
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push(form);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("Usuario registrado");
    volver();
  };

  return (
    <div className="app-wrapper centered-page">
      <div className="form-container" style={{ maxWidth: 480 }}>
        <h2 className="card-title">Crear Usuario</h2>

        <form onSubmit={guardarUsuario}>
          <label className="text-muted" htmlFor="nombres">Nombres</label>
          <input id="nombres" name="nombres" placeholder="Nombres completos" onChange={handleChange} required />

          <label className="text-muted" htmlFor="documento">Documento</label>
          <input id="documento" name="documento" placeholder="Documento" onChange={handleChange} required />

          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ flex: 1 }}>
              <label className="text-muted" htmlFor="edad">Edad</label>
              <input id="edad" name="edad" type="number" placeholder="Edad" onChange={handleChange} required />
            </div>
            <div style={{ flex: 1 }}>
              <label className="text-muted" htmlFor="fecha">Fecha</label>
              <input id="fecha" name="fecha" type="date" onChange={handleChange} required />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ flex: 1 }}>
              <label className="text-muted" htmlFor="grupo">Grupo</label>
              <select id="grupo" name="grupo" onChange={handleChange} required>
                <option value="">Seleccionar</option>
                <option>A</option><option>B</option><option>O</option><option>AB</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label className="text-muted" htmlFor="rh">RH</label>
              <select id="rh" name="rh" onChange={handleChange} required>
                <option value="">Seleccionar</option>
                <option>+</option><option>-</option>
              </select>
            </div>
          </div>

          <label className="text-muted" htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" placeholder="Contraseña" onChange={handleChange} required />

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Guardar</button>
            <button type="button" className="btn btn-secondary" onClick={volver} style={{ flex: 1 }}>Volver</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CrearUsuario;
