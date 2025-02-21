import React from 'react'
import styles from './index.module.css'
import { Button } from '@nextui-org/react'

const ValoresEmpresa = () => {
  return (
    <div className={styles.CuadroPrincipal}>
      <div className={styles.CuadroTexto}>
        <h2>¿Por Qué contar con nosotros?</h2>
        <h1 className={styles.SubTitutoPrincipal}>Convertimos tu ideas en un sistema robusto </h1>
        <h1 className={styles.SubTituloSecundario}>Con grandes herramientas tecnologicas y seguridad</h1>
      </div>
      <div className={styles.CuadroSubTexto}>
        <div className={styles.CuadroTextoPresentacion}>
          <p>
            En Empresoft, no solo desarrollamos software, creamos soluciones tecnológicas que impulsan el crecimiento y la eficiencia de tu negocio. Nos especializamos en el desarrollo de plataformas web modernas, seguras y escalables, utilizando tecnologías de vanguardia como React, TypeScript, Tailwind CSS y Node.js.
          </p>
          <Button color="primary" className={styles.BotonBuscar}>Saber Mas</Button>
        </div>

        <div>
          <h1 className={styles.SubTitutoPrincipal}>Me</h1>
        </div>
      </div>
    </div>
  )
}

export default ValoresEmpresa