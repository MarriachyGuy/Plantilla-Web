import React from 'react'
import SliderCubo from './SliderCubo'
import Style from './styles.module.css'
const PresentacionEmpresa = () => {
  return (
    <div className={Style.PresentacionEmpresa}>
      <div className={Style.Contenedor2}>
        <SliderCubo />
      </div>
      <div className={Style.Contenedor1}>
        
        <h1 className={Style.h1Contenedor1}> En Soluciones Tecnologicas Integrales</h1>
        <h2 className={Style.h2Contenedor1}>Te ayudamos a impulsar tu plataforma mediante : </h2>
        <div>
          <ul className={Style.ListaBeneficios}>
            <li>Desarrollo Web</li>
            <li>Mantenimiento del Sistema</li>
            <li>Gestion de Base de Datos</li>
            <li>Mejores de Sistema</li>
            <li>Manejo de Hosting</li>
            
          </ul>
        </div>
      </div>
      
    </div>
  )
}

export default PresentacionEmpresa