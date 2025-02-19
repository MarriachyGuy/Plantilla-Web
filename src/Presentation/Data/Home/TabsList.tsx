import { BiLike } from "react-icons/bi";
import { FaUserCircle } from "react-icons/fa";
import { BiBuildingHouse } from "react-icons/bi";
import { GoProject } from "react-icons/go";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
export const TabsLista = [

   
            {
                id: "tab1",
                title: "Tu proyecto",
                icon: <GoProject size={44} />,
                activeIcon: <GoProject size={44} color="white" />,
                content: `No partimos con prejuicios sobre ningún proyecto. Valoramos todas las etapas y momentos cruciales de tu empresa. Nos dedicamos a comprender tu punto de partida, ya que nuestro objetivo es ayudar a tu marca a destacar de una manera única, al tiempo que optimizamos al máximo tu inversión.`,
            },
            {
                id: "tab2",
                title: "Tu marca",
                icon: <BiBuildingHouse size={44} />,
                activeIcon: <BiBuildingHouse size={44} color="white" />,
                content: `Para nosotros, este aspecto es de suma importancia. Todo lo que creamos, ya sea un sitio web, un blog, un plan funcional o una tienda, se desarrolla teniendo en mente la esencia de tu marca, es decir, lo que significa para ti.`,
            },
            {
                id: "tab3",
                title: "Los clientes",
                icon: <FaUserCircle size={44} />,
                activeIcon: <FaUserCircle size={44} color="white" />,
                content: `Consideramos que el núcleo de una marca reside en sus clientes. La mejor fuente de información proviene directamente de los clientes o del equipo de ventas.`,
            },
            {
                id: "tab4",
                title: "Predisposición",
                icon: <BiLike size={44} />,
                activeIcon: <BiLike size={44} color="white" />,
                content: `Valoramos esta actitud. Es la forma en que realmente funcionamos. Nuestra forma de trabajar con nuestros clientes es colaborativa y cercana.`,
            },
            {
                id: "tab5",
                title: "Inversión",
                icon: <FaMoneyBillTrendUp size={44} />,
                activeIcon: <FaMoneyBillTrendUp size={44} color="white" />,
                content: `Estamos dispuestos a hacer todo lo que esté a nuestro alcance para adaptarnos a tu presupuesto.`,
            },
       
];