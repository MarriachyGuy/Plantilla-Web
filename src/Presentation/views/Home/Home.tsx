import { Hero } from "./hero";
import { Features } from "./feacture";
import { IoLogoWhatsapp } from "react-icons/io5";
import styles from './index.module.css'
const Inicio = () => {
  return (
    <div>
        <Hero />
        <Features /> 
        <button className={styles['boton-flotante']}>
        <IoLogoWhatsapp size={40} />
      </button>
    </div>
  )
}

export default Inicio