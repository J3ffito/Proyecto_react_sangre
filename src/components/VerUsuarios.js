function VerUsuarios() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  return (
    <div>
      <h3>Usuarios Registrados</h3>

      {usuarios.map((u, i) => (
        <div key={i}>
          <strong>{u.nombres}</strong> — {u.grupo}{u.rh}
          <br />Doc: {u.documento}
          <br />Edad: {u.edad}
          <hr />
        </div>
      ))}
    </div>
  );
}

export default VerUsuarios;
