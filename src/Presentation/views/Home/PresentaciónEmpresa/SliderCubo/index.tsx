import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Style from "./styles.module.css"
import 'swiper/css';
import 'swiper/css/effect-cube';
import { EffectCube, Autoplay } from 'swiper/modules';
import Fondo1 from '../../../../../assets/img/Home/PresentacionEmpresa/33.webp'
import Fondo2 from '../../../../../assets/img/Home/PresentacionEmpresa/que-es-ingenieria-software-800x450.original.webp'
import Fondo3 from '../../../../../assets/img/Home/PresentacionEmpresa/tipos-de-software-100.webp'
import Fondo4 from '../../../../../assets/img/Home/PresentacionEmpresa/what-activities-are-involved-in-website-maintenance-min.webp'

const SliderCubo = () => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      });
    };

    const observerOptions = {
      threshold: 0.5,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (sliderRef.current) {
      observer.observe(sliderRef.current);
    }

    return () => {
      if (sliderRef.current) {
        observer.unobserve(sliderRef.current);
      }
    };
  }, []);

  return (
    <div ref={sliderRef} className={`${Style.contenedorpresentacion} ${isVisible ? Style.animate : Style.hidden}`}>
      <div className={Style.contenedorslider}>
        <Swiper
          effect={'cube'}
          grabCursor={true}
          loop={true}
          modules={[EffectCube, Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          className="mySwiper"
        >
          <SwiperSlide>
            <Image alt="Imagen 1" src={Fondo1} className={Style.swiperImage} />
          </SwiperSlide>
          <SwiperSlide>
            <Image alt="Imagen 2" src={Fondo2} className={Style.swiperImage} />
          </SwiperSlide>
          <SwiperSlide>
            <Image alt="Imagen 3" src={Fondo3} className={Style.swiperImage} />
          </SwiperSlide>
          <SwiperSlide>
            <Image alt="Imagen 4" src={Fondo4} className={Style.swiperImage} />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default SliderCubo;
