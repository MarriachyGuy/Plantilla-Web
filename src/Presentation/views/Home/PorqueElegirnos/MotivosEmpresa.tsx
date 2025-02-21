import React, { useEffect, useState, useRef } from 'react';
import styles from './index.module.css';

const MotivosEmpresa = () => {
  const [visible, setVisible] = useState(false);
  const textRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            setVisible(false);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (textRef.current) observer.observe(textRef.current);

    return () => {
      if (textRef.current) observer.unobserve(textRef.current);
    };
  }, []);

  return (
    <div className={styles.CuadroPrincipal}>
      <div className={styles.CuadroTexto}>
        <h1 className={styles.SubTitutoPrincipal}>Aquí con Empresoft Perú</h1>
        <h1
          ref={textRef}
          className={`${styles.SubTituloSecundario} ${visible ? styles.active : ''}`}
        >
          Con grandes herramientas tecnológicas y seguridad te ofrecemos :
        </h1>
      </div>
    </div>
  );
};

export default MotivosEmpresa;
