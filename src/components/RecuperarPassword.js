import { useState } from "react";

function RecuperarPassword({ volver }) {
  const [documento, setDocumento] = useState("");
  const [nueva, setNueva] = useState("");

  const actualizar = (e) => {
    e.preventDefault();
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const u = usuarios.find(x => x.documento === documento);

    if (!u) return alert("Usuario no existe");

    u.password = nueva;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Contraseña actualizada");
    volver();
  };

  return (
    <div className="app-wrapper centered-page">
      <div className="form-container" style={{ maxWidth: 420 }}>
        <h2 className="card-title">Recuperar Contraseña</h2>

        <form onSubmit={actualizar}>
          <label className="text-muted" htmlFor="doc-rec">Documento</label>
          <input id="doc-rec" placeholder="Documento" onChange={e => setDocumento(e.target.value)} required />

          <label className="text-muted" htmlFor="nueva">Nueva Contraseña</label>
          <input id="nueva" type="password" placeholder="Nueva Contraseña" onChange={e => setNueva(e.target.value)} required />

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Guardar</button>
            <button type="button" className="btn btn-secondary" onClick={volver} style={{ flex: 1 }}>Volver</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RecuperarPassword;
