'use client';
import { motion } from 'framer-motion';
import CardHome from '@/Presentation/views/Home/CardsHome/CardHome';
import TabsValores from '@/Presentation/views/Home/TabsValores/Index';
import PresentacionEmpresa from '../PresentaciónEmpresa/PresentacionEmpresa';
import SliderCardVert from '../PresentaciónEmpresa/SliderCardVertical/SliderCardVert';
import Styles from './index.module.css'

export function Features() {
  return (
    <section >

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2
          className={Styles.h2Transforma}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Transforma la Manera de Trabajar en tu Planta con Soluciones Tecnológicas Integrales S.A.C
        </motion.h2>
        <motion.p
          className={Styles.pTrabajo}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Transforma la manera de trabajar de tus equipos con STI, el software diseñado para optimizar la eficiencia y
          calidad en la industria alimentaria.
        </motion.p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

        <CardHome />

      </div>
      <div>
        <PresentacionEmpresa />
      </div>
      <div style={{ padding: '4rem 2rem' }}>
        <TabsValores />
      </div>
      <div>
        <SliderCardVert />
      </div>
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            className={Styles.boton_probar}
          >
            Probar Ahora
          </button>
          <a
            href="#"
            className={Styles.enlacefunciones}
          >
            Ver más funciones
          </a>
        </motion.div>
      </div>


    </section>
  );
}
