//rfce
import React, { useState } from 'react'
import Boton from './Boton'

function Semana({laboral=true,extendida=false,
  diasPreseleccionados=[false,false,false,false,false,false,false],
  actualizar}) {
    const [dias,setDias]=useState([{nombre:'Lunes',activo:diasPreseleccionados[0]},
      {nombre:'Martes',activo:diasPreseleccionados[1]},
      {nombre:'Miercoles',activo:diasPreseleccionados[2]},
      {nombre:'Jueves',activo:diasPreseleccionados[3]},
      {nombre:'Viernes',activo:diasPreseleccionados[4]},
      {nombre:'Sabado',activo:diasPreseleccionados[5]},
      {nombre:'Domingo',activo:diasPreseleccionados[6]}
    ]);

    const clickDia=(indice)=>{
      let diasNuevo=[...dias]; //Desarticular (desestructurar) el arreglo para crear una copia con otro nombre
      diasNuevo[indice].activo=!diasNuevo[indice].activo;
      setDias(diasNuevo);
      if(actualizar)
        actualizar(indice)
      //actualizar con la funcion que reciba semana
    }

    //Identificar cuando cambien los dias
    //useEffect con la dependencia dias
  return (
    <div>
      {
        dias.map((dia,indice)=>
          <Boton key={indice} texto={dia.nombre} activo={dia.activo} 
         presionar={()=>{clickDia(indice)}}></Boton>
        )
      }
        
    </div>
  )
}

export default Semana