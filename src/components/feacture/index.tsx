'use client';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardBody, Image } from '@nextui-org/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css'; // Importa los estilos necesarios para Swiper
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Importa imágenes directamente
import desarrollo1 from '../../assets/img/SliderCard/desarrollo1.webp';
import desarrollo2 from '../../assets/img/SliderCard/desarrollo2.webp';
import desarrollo3 from '../../assets/img/SliderCard/desarrollo3.webp';
import desarrollo4 from '../../assets/img/SliderCard/desarrollo4.webp';

// Listas de imágenes separadas
const SliderImg1 = [desarrollo1, desarrollo2, desarrollo3, desarrollo4];
const SliderImg2 = [desarrollo1, desarrollo3];

// Lista de características con datos e imágenes
const features = [
  {
    title: 'Registro Integral',
    description: 'Registra materias primas, proveedores, productos terminados y ventas en un solo lugar.',
    images: SliderImg1,
  },
  {
    title: 'Personalización a Medida',
    description: 'Adaptamos STI a las necesidades específicas de tu planta.',
    images: SliderImg2,
  },
  {
    title: 'Aplicativo Móvil',
    description: 'Controla tu producción y visualiza indicadores fácilmente desde tu móvil.',
    images: SliderImg1,
  },
  {
    title: 'Control de calidad',
    description: 'Herramientas integradas para asegurar la calidad en cada etapa del proceso.',
    images: SliderImg2,
  },
  {
    title: 'Indicadores de Desempeño',
    description: 'Monitorea indicadores clave como la merma y eficiencia de producción en tiempo real.',
    images: SliderImg1,
  },
  {
    title: 'Seguridad y trazabilidad',
    description: 'Registra y sigue cada lote desde la materia prima hasta el producto final.',
    images: SliderImg2,
  },
];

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
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="py-4">
                <CardBody className="overflow-visible py-2">
                  <Swiper
                    spaceBetween={10}
                    slidesPerView={1} // Mostrar solo una imagen por slide
                    loop={true}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    modules={[Navigation, Pagination, Autoplay]}
                  >
                    {feature.images.map((image, imgIndex) => (
                      <SwiperSlide key={imgIndex}>
                        <Image
                          src={image.src}
                          alt={`Imagen de ${feature.title} ${imgIndex + 1}`}
                          className="object-cover rounded-xl"
                          width={270}
                          height={150}
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </CardBody>
                <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                  <p className="text-tiny uppercase font-bold">{feature.title}</p>
                  <small className="text-default-500">{feature.description}</small>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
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
                background: '#0070f3',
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
