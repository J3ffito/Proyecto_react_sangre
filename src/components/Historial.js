function Historial({ usuario }) {
  const citas = JSON.parse(localStorage.getItem("citas")) || [];
  const propias = citas.filter(c => c.documento === usuario.documento);

  return (
    <div>
      <h3>Historial de Donaciones</h3>

      {propias.length === 0 && <p>No tienes citas anteriores.</p>}

      {propias.map((c, i) => (
        <div key={i}>
          <strong>{c.tipo}</strong>
          <br />Fecha: {c.fecha}
          <br />Hora: {c.hora}
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Historial;
