'use client'
import { motion } from 'framer-motion'
import { Button } from '@nextui-org/react'
import CountUp from "react-countup";
import styles from './styles.module.css'

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div 
            className={styles.textContent}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={styles.title}>
              <span className={styles.titleLine}>Transforma tu</span>
              <span className={styles.titleHighlight}>Planta de Alimentos</span>
              <span className={styles.titleLine}>con STI S.A.C</span>
            </h1>
            <p className={styles.description}>
              Soluciones Tecnólogicas Integrales S.A.C - Realiza
            </p>
            <p className={styles.description}>
              La solución integral y personalizable para la gestión de producción, calidad y trazabilidad
            </p>
            <div className={styles.cta}>
              <Button className={styles.botonInformacion}   variant="solid" size="lg">
                Solicitar Información
              </Button>
            </div>
          </motion.div>

          <motion.div 
            className={styles.statsContainer}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.stats}>
              <div className={styles.statCard}>
                <h3 className={styles.statTitle}>Cantidad de Producciones</h3>
                <p className={styles.statValue}> <CountUp end={1254} duration={2} /></p>
                <span className={styles.statTrend}>+5.7% mes anterior</span>
              </div>
              <div className={styles.statCard}>
                <h3 className={styles.statTitle}>Producciones Observadas</h3>
                <p className={styles.statValue}><CountUp end={976} duration={2} /></p>
                <span className={styles.statTrend}>+3.4% mes anterior</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

