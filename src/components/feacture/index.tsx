'use client';
import { motion } from 'framer-motion';
import CardHome from './cards/CardHome';
import TabsValores from '../Home/TabsValores/Index';

// Importa imágenes directamente


export function Features() {
  return (
    <section style={{ padding: '4rem 2rem', background: '#f9f9f9' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2
          style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '1rem',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Transforma la Manera de Trabajar en tu Planta con Soluciones Tecnológicas Integrales S.A.C
        </motion.h2>
        <motion.p
          style={{
            fontSize: '1.2rem',
            textAlign: 'center',
            marginBottom: '2rem',
            color: '#666',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Transforma la manera de trabajar de tus equipos con STI, el software diseñado para optimizar la eficiencia y
          calidad en la industria alimentaria.
        </motion.p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

          <CardHome />

        </div>
        <div>
          <TabsValores />
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <button
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 'bold',
                color: '#fff',
                background: '#00a7e1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                marginRight: '1rem',
              }}
            >
              Probar Ahora
            </button>
            <a
              href="#"
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 'bold',
                color: '#0070f3',
                background: 'transparent',
                border: '1px solid #0070f3',
                borderRadius: '8px',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              Ver más funciones
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
