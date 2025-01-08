'use client'

import { motion } from 'framer-motion'
import styles from './index.module.css'

const features = [
  {
    title: 'Registro Integral',
    description: 'Registra materias primas, proveedores, productos terminados y ventas en un solo lugar.',
    image: '/features/registro-integral.png'
  },
  {
    title: 'Personalización a Medida',
    description: 'Adaptamos STI a las necesidades específicas de tu planta.',
    image: '/features/personalizacion.png'
  },
  {
    title: 'Aplicativo Móvil',
    description: 'Controla tu producción y visualiza indicadores fácilmente desde tu móvil.',
    image: '/features/app-movil.png'
  },
  {
    title: 'Control de calidad',
    description: 'Herramientas integradas para asegurar la calidad en cada etapa del proceso.',
    image: '/features/control-calidad.png'
  },
  {
    title: 'Indicadores de Desempeño',
    description: 'Monitorea indicadores clave como la merma y eficiencia de producción en tiempo real.',
    image: '/features/indicadores.png'
  },
  {
    title: 'Seguridad y trazabilidad',
    description: 'Registra y sigue cada lote desde la materia prima hasta el producto final.',
    image: '/features/seguridad.png'
  }
]

export function Features() {
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Transforma la Manera de Trabajar en tu Planta con Soluciones Tecnólogica Integrales S.A.C
        </motion.h2>
        <motion.p 
          className={styles.sectionDescription}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Transforma la manera de trabajar de tus equipos con STI, el software diseñado para optimizar la eficiencia y calidad en la industria alimentaria.
        </motion.p>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={styles.featureCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <div className={styles.featureImage}>
                <img src={feature.image} alt={feature.title} />
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className={styles.actions}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={styles.actionButtons}
          >
            <button className={styles.primaryButton}>Probar Ahora</button>
            <a href="#" className={styles.secondaryButton}>
              Ver más funciones
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
