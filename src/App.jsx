
import { useState } from 'react'
import './App.css'

function App() {

  const [usuario, SetUsuario] = useState('')
  const [password, setPassword] = useState('')
  return (
    <>
      <h2>Inciar sesión</h2>
      <input
        type="text"
        name=""
        id="usuario"
        value={usuario}
        onChange={cambiarUsuario}
      />
      <input
        type="password"
        name=""
        id="password"
        value={password}
        onChange={cambiarpasword}
      />
      <button onClick={ingresar}>Ingresar</button>
    </>
  );

  function cambiarUsuario(evento) {
    SetUsuario(evento.target.value)
  }

  function cambiarpasword(evento) {
    setPassword(evento.target.value)
  }

  function ingresar () {

    if (usuario === 'admin' && password === '12345') {
      alert ('Iniciando sesion con usuario: ' + usuario + ' y la conraseña: ' + password);
    } else {
      alert ('Datos incorrectos, intente nuevamente');
    }
  }
}

export default App
