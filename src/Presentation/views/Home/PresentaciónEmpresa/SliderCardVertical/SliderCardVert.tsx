import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Style from './index.module.css';
import { Tecnologias_Lista } from '@/Presentation/Data/TecnologiasEmpresa/TecnologiasLista';


const SliderCardVert = () => {
  const h1Ref = useRef<HTMLHeadingElement | null>(null);
 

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
    

    
  }, []);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [background, setBackground] = useState<string>(Tecnologias_Lista[1].background);
  const lineRef = useRef<HTMLSpanElement>(null);

  const handleClick = (id: number, event: React.MouseEvent<HTMLLIElement>) => {
    setSelectedId(id);
    const target = event.currentTarget;
    if (lineRef.current) {
      lineRef.current.style.left = `${target.offsetLeft}px`;
      lineRef.current.style.width = `${target.offsetWidth}px`;
    }
    const selectedTech = Tecnologias_Lista.find((icon) => icon.id === id);
    if (selectedTech) {
      setBackground(selectedTech.background);
    }
  };

  useEffect(() => {
   
    const initialSelected = document.querySelector(`.${Style.SliderNavLista}`);
    if (initialSelected && lineRef.current) {
      lineRef.current.style.left = `${(initialSelected as HTMLElement).offsetLeft}px`;
      lineRef.current.style.width = `${(initialSelected as HTMLElement).offsetWidth}px`;
    }
  }, []);

  return (
    <div
      className={Style.ContenedorPrincipal}
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${background})`
      }}
    >
      <div className={Style.Contenedor}>
        <div>
          
          <h1 className={Style.TextoPrincipal}>Aqui trabajamos con altas tecnologias</h1>
          <p ref={h1Ref} className={Style.Subtextoprincipal}>En Empresoft Perú, nos especializamos en el desarrollo de plataformas web modernas, eficientes y escalables. Para lograrlo, utilizamos un conjunto de tecnologías de vanguardia que garantizan rendimiento, seguridad y una excelente experiencia de usuario.</p>
        </div>
        <ul className={Style.SliderNav}>
          {Tecnologias_Lista.map((icon) => (
            <li
              key={icon.id}
              className={`${Style.SliderNavLista} ${selectedId === icon.id ? Style.active : ''}`}
              onClick={(event) => handleClick(icon.id, event)}
            >
              <Image src={icon.src} alt={icon.alt} />
            </li>
          ))}
          <span className={Style.linea_sepadora} ref={lineRef}></span>
        </ul>
      </div>
      <div className={Style.bigCircle}>
        {Tecnologias_Lista.map((icon) => (
          <div
            key={icon.id}
            className={`${Style.bigImg} ${selectedId === icon.id ? Style.active : ''}`}
          >
            <Image src={icon.src} alt={icon.alt} className={Style.IconoGrande} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SliderCardVert;
