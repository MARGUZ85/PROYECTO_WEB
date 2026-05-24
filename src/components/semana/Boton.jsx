//rfc
import React, { useState } from 'react'
import './boton.css'

export default function Boton({texto,activo=false,presionar}) {
    
    const[estado,setEstado]=useState(activo);
  return (
    <button className={'boton ' + (activo? 'activo':'')}  type='button'
    onClick={presionar}>{texto}</button>
    // onClick={()=>setEstado(!estado)}>{texto}</button>

  )
}
