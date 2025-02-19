import React from 'react'
import Styles from './index.module.css'
import { ServiciosEmpresaList } from '@/Presentation/Data/ServiciosEmpresoft/ServiciosEmpresa'

const Servicios = () => {
  return (
    <div className={Styles.contenedorservicios}>
      {ServiciosEmpresaList.map((cuadro, index) => (
        <div key={index} className={Styles.cuadro_original} >
          <div className={Styles.Icono}>{cuadro.icono}</div>
          <h1 className={Styles.TituloServicio}>{cuadro.titulo}</h1>
          <p className={Styles.TextoServicio}>{cuadro.contenido}</p>
        </div>

      ))}
    </div>

  )
}

export default Servicios