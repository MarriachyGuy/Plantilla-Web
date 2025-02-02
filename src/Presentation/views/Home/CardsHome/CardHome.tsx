import React from 'react';
import desarrollo1 from '../../../../assets/img/SliderCard/desarrollo1.webp';
import desarrollo2 from '../../../../assets/img/SliderCard/desarrollo2.webp';
import desarrollo3 from '../../../../assets/img/SliderCard/desarrollo3.webp';
import desarrollo4 from '../../../../assets/img/SliderCard/desarrollo4.webp';
import { Card, CardHeader, CardBody, Image } from '@nextui-org/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './index.module.css';

// Componente reutilizable para cada tarjeta
const SliderCard = ({ title, description, images }: { title: string, description: string, images: string[] }) => (
    
    <Card className={styles.card}>
        <CardBody className={styles.cardbody}>
            <Swiper
                spaceBetween={20}
                slidesPerView="auto"
                centeredSlides={true}
                loop={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                modules={[Autoplay]}
            >
                {images.map((image, index) => (
                    <SwiperSlide key={index} className={styles.cardslider}> {/* Cambia a w-[800px] */}
                    <Image
                        src={image}
                        alt={`Slide ${index + 1}`}
                        className={styles.cardImagen}
                    />
                </SwiperSlide>
                ))}
            </Swiper>
        </CardBody>
        <CardHeader className={styles.cardheader}>
            <h4 className={styles.cardTitulo}>{title}</h4>
            <p className={styles.cardTexto}>{description}</p>
        </CardHeader>
    </Card>
);

const CardHome = () => {
    // Datos de las tarjetas
    const cardsData = [
        {
            title: 'Registro Integral',
            description: 'Registra materias primas, proveedores, productos terminados y ventas en un solo lugar.',
            images: [desarrollo1.src, desarrollo4.src, desarrollo2.src, desarrollo3.src],
        },
        {
            title: 'Gestión Avanzada',
            description: 'Optimiza tus procesos de gestión con herramientas avanzadas y fáciles de usar.',
            images: [desarrollo2.src, desarrollo1.src, desarrollo3.src, desarrollo4.src],
        },
        {
            title: 'Analítica Inteligente',
            description: 'Obtén reportes detallados para tomar decisiones informadas.',
            images: [desarrollo3.src, desarrollo2.src, desarrollo1.src, desarrollo4.src],
        },
        
        
    ];

    return (
        <div className={styles.contenedor_cards}>
            {cardsData.map((card, index) => (
                <SliderCard
                    key={index}
                    title={card.title}
                    description={card.description}
                    images={card.images}
                />
            ))}
        </div>
    );
};

export default CardHome;
