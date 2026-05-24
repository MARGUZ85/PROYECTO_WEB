import React, { useEffect, useState } from 'react'
import Semana from '../components/semana/Semana'

function ListaPersonas() {
  const [personas, setPersonas] = useState([])
  const [formularioVisible, setFormularioVisible] = useState(false)

  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [correo, setCorreo] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [descripcion, setDescripcion] = useState('')

  const [disponibilidad, setDisponibilidad] = useState([false, false, false, false, false, false, false])

  const API_URL = 'https://localhost:7234/api/usuarios'

  const cambiarDisponibilidad = (indice) => {
    let nuevaDisponibilidad = [...disponibilidad]
    nuevaDisponibilidad[indice] = !nuevaDisponibilidad[indice]
    setDisponibilidad(nuevaDisponibilidad)
  }

  const cargarUsuarios = () => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) throw new Error('Error al obtener datos de la API')
        return response.json()
      })
      .then(data => {
        setPersonas(data)
      })
      .catch(error => console.error("Error conectando al backend:", error))
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  const guardar = () => {
    const nuevoUsuario = {
      nombre: nombre,
      apellidos: apellidos,
      correo: correo,
      contraseña: contraseña,
      descripcion: descripcion,
      foto: null
    }

    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nuevoUsuario)
    })
      .then(response => {
        if (!response.ok) throw new Error('No se pudo guardar el usuario en el servidor')
        return response.json()
      })
      .then(() => {
        cargarUsuarios()
        setNombre('')
        setApellidos('')
        setCorreo('')
        setContraseña('')
        setDescripcion('')
        setFormularioVisible(false)
      })
      .catch(error => alert("Error al guardar: " + error.message))
  }

  const eliminarPersona = (id, nombreCompleto) => {
    const confirmar = window.confirm(`¿Estás seguro de que deseas eliminar a ${nombreCompleto}?`)
    if (confirmar) {
      fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('No se pudo eliminar el usuario en el servidor')
          }
          alert('Usuario eliminado correctamente')
          cargarUsuarios()
        })
        .catch(() => {
          alert('Hubo un error al intentar eliminar al usuario')
        })
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <button type='button' onClick={() => setFormularioVisible(true)}>Agregar Persona</button>

      {formularioVisible && (
        <form style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
          <h3>Nuevo Usuario</h3>

          <input type="text" placeholder='Nombre' value={nombre} onChange={(e) => setNombre(e.target.value)} required />
          <input type="text" placeholder='Apellidos' value={apellidos} onChange={(e) => setApellidos(e.target.value)} required />
          <input type="email" placeholder='Correo electrónico' value={correo} onChange={(e) => setCorreo(e.target.value)} required />
          <input type="password" placeholder='Contraseña' value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />
          <input type="text" placeholder='Descripción (Opcional)' value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

          <label style={{ fontSize: '14px', marginTop: '5px' }}>Disponibilidad (Local):</label>
          <Semana actualizar={cambiarDisponibilidad} />

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type='button' onClick={guardar}>Guardar en BD</button>
            <button type='button' onClick={() => setFormularioVisible(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
            <th>Persona</th>
            <th>Correo</th>
            <th>Descripción</th>
            <th>Disponibilidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {personas.map((persona) => (
            <tr key={persona.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px 0' }}>{persona.nombre} {persona.apellidos}</td>
              <td>{persona.correo}</td>
              <td>{persona.descripcion || <span style={{ color: '#aaa' }}>Sin descripción</span>}</td>
              <td>
                <Semana diasPreseleccionados={persona.disponibilidad || [false, false, false, false, false, false, false]} />
              </td>
              <td>
                <button type="button" style={{ marginRight: '5px' }}>Editar</button>
                <button type="button" onClick={() => eliminarPersona(persona.id, `${persona.nombre} ${persona.apellidos}`)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListaPersonas