import React from 'react';
import { cardsData } from '@/Presentation/Data/Home/CardsData';
import { Card, CardHeader, CardBody, Image } from '@nextui-org/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './index.module.css';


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
                    <SwiperSlide key={index} className={styles.cardslider}> 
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
