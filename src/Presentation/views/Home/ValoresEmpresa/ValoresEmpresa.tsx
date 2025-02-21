import React from 'react';
import styles from './index.module.css';
import { Card, CardFooter, Image, Button } from '@nextui-org/react';
import experiencia from  "../../../../assets/img/Home/Beneficios/experiencia.webp";
import Soporte from  "../../../../assets/img/Home/Beneficios/mantenimiento.webp";
import { FaUserGear } from "react-icons/fa6";
import { BsHouseGearFill } from "react-icons/bs";
import Innovacion from "../../../../assets/img/Home/Beneficios/innovacion.webp";
import { BiSolidLike } from "react-icons/bi";
const valores = [
  { id: 1, titulo: "Experiencia y conocimiento", imagen: experiencia.src , icono:<BiSolidLike size={50}/> ,texto:'Contamos con un equipo de expertos en tecnología que diseña y desarrolla soluciones a la medida, adaptadas a las necesidades de tu negocio.' },
  { id: 2, titulo: "Soporte y mantenimiento continuo", imagen: Soporte.src, icono:<FaUserGear size={50}/>,texto:'No solo creamos tu software, sino que te acompañamos en todo el proceso con actualizaciones, mejoras y asistencia técnica cuando la necesites.' },
  { id: 3, titulo: "Innovación constante", imagen: Innovacion.src , icono:<BsHouseGearFill size={50}/>,texto:'Utilizamos metodologías ágiles como Kanban, asegurando un desarrollo eficiente, flexible y transparente para que siempre estés al tanto del progreso de tu proyecto.' },
];

const ValoresEmpresa = () => {
  return (
    <div className={styles.CuadroPrincipal}>
      <div className={styles.CuadroTexto}>
        <h2>¿Por qué contar con nosotros?</h2>
        <h1 className={styles.SubTitutoPrincipal}>Convertimos tus ideas en un sistema robusto</h1>
        <h1 className={styles.SubTituloSecundario}>Con grandes herramientas tecnológicas y seguridad</h1>
      </div>
      <div className={styles.CuadroSubTexto}>
        <div className={styles.CuadroTextoPresentacion}>
          <p>
            En Empresoft, no solo desarrollamos software, creamos soluciones tecnológicas que impulsan el crecimiento y la eficiencia de tu negocio.
          </p>
          <Button color="primary" className={styles.BotonBuscar}>Saber Más</Button>
        </div>

        <div className={styles.contenedorbeneficios}>
          {valores.map((item) => (
            <div key={item.id} className={styles.cardContainer}>
              <div className={styles.cardInner}>
                <Card isPressable shadow="sm" className={styles.cardFront}>
                  <Image  className={styles.imagencard} src={item.imagen} width={310} height={318} alt={item.titulo} />
                  <CardFooter className={styles.cardfooter}>
                    <p className={styles.textocard}>{item.titulo}</p>
                  </CardFooter>
                </Card>
                <div className={styles.cardBack}>
                {item.icono}
                <p className={styles.cardTexto}>{item.texto}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ValoresEmpresa;
