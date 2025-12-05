import { useState } from "react";
import Login from "./components/Login";
import Home from "./components/Home";
import './App.css';


function App() {
  const [usuarioLogeado, setUsuarioLogeado] = useState(null);

  return (
    <div>
      {usuarioLogeado ? (
        <Home usuario={usuarioLogeado} setUsuarioLogeado={setUsuarioLogeado} />
      ) : (
        <Login setUsuarioLogeado={setUsuarioLogeado} />
      )}
    </div>
  );
}

export default App;
