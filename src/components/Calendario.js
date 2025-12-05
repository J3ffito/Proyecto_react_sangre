import { useState } from "react";

function Calendario({ usuario }) {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [tipo, setTipo] = useState("");

  const agendar = () => {
    const citas = JSON.parse(localStorage.getItem("citas")) || [];

    citas.push({
      documento: usuario.documento,
      nombre: usuario.nombres,
      tipo,
      fecha,
      hora
    });

    localStorage.setItem("citas", JSON.stringify(citas));

    alert("Cita agendada");
  };

  return (
    <div>
      <h3>Agendar Donación</h3>

      <select onChange={e => setTipo(e.target.value)}>
        <option>Tipo de donación</option>
        <option>Sangre</option>
        <option>Plaquetas</option>
        <option>Glóbulo Rojo</option>
      </select>

      <input type="date" onChange={e => setFecha(e.target.value)} />

      <input
        type="time"
        min="07:00"
        max="17:00"
        onChange={e => setHora(e.target.value)}
      />

      <button onClick={agendar}>Guardar Cita</button>
    </div>
  );
}

export default Calendario;
