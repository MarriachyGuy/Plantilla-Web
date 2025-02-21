import React, { useEffect, useRef, useState } from 'react';
import Styles from './index.module.css';
import { ServiciosEmpresaList } from '@/Presentation/Data/ServiciosEmpresoft/ServiciosEmpresa';

const Servicios = () => {
  const cuadroRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null); // Estado para manejar el hover

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add(Styles.animate);
              entry.target.classList.remove(Styles.hidden);
            }, index * 200);
          } else {
            entry.target.classList.remove(Styles.animate);
            entry.target.classList.add(Styles.hidden);
          }
        });
      },
      { threshold: 0.2 }
    );

    cuadroRefs.current.forEach((cuadro) => {
      if (cuadro) observer.observe(cuadro);
    });

    return () => {
      cuadroRefs.current.forEach((cuadro) => {
        if (cuadro) observer.unobserve(cuadro);
      });
    };
  }, []);

  return (
    <div className={Styles.contenedorservicios}>
      {ServiciosEmpresaList.map((cuadro, index) => (
        <div
          key={index}
          ref={(el) => {
            cuadroRefs.current[index] = el;
          }}
          className={`${Styles.cuadro_original} ${Styles.hidden}`}
          onMouseEnter={() => setHoverIndex(index)}
          onMouseLeave={() => setHoverIndex(null)}
        >
          <div className={Styles.Icono}>
            {hoverIndex === index ? cuadro.icono_activo : cuadro.icono} 
          </div>
          <h1 className={Styles.TituloServicio}>{cuadro.titulo}</h1>
          <p className={Styles.TextoServicio}>{cuadro.contenido}</p>
        </div>
      ))}
    </div>
  );
};

export default Servicios;
