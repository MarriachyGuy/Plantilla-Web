import SliderCubo from './SliderCubo';
import Style from './styles.module.css';
import React, { useEffect, useRef } from 'react';

const PresentacionEmpresa = () => {
  const h1Ref = useRef<HTMLHeadingElement | null>(null);
  const h2Ref = useRef<HTMLHeadingElement | null>(null);
useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(Style.animate);
        } else {
          entry.target.classList.remove(Style.animate);
        }
      });
    };

    const observerOptions = {
      threshold: 0.5,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (h1Ref.current) observer.observe(h1Ref.current);
    if (h2Ref.current) observer.observe(h2Ref.current);
    

  }, []);

  return (
    <div className={Style.PresentacionEmpresa}>
      <div   className={Style.Contenedor2}>
        <SliderCubo />
      </div>
      <div className={Style.Contenedor1}>
        <h1 ref={h1Ref} className={Style.h1Contenedor1}>
          Aqui en Empresoft Perú
        </h1>
        <h2 ref={h2Ref} className={Style.h2Contenedor1}>
          Te ayudamos a impulsar tu plataforma mediante:
        </h2>
        <div>
          <ul className={Style.ListaBeneficios}>
            {['Desarrollo Web', 'Mantenimiento del Sistema', 'Gestión de Base de Datos', 'Mejoras de Sistema', 'Manejo de Hosting'].map((beneficio, index) => (
              <li
                key={index}
                
                className={Style.liItem}
                style={{ animationDelay: `${index * 0.2}s` }} 
              >
                {beneficio}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PresentacionEmpresa;
