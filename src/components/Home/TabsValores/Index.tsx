import React, { useState } from "react";
import { FaRegUser, FaUserAlt } from "react-icons/fa"; // Íconos para normal y activo
import { FaUserClock } from "react-icons/fa6";
import styles from "./index.module.css"
const TabsValores = () => {
    const [activeTab, setActiveTab] = useState("tab1");

    const tabs = [
        {
            id: "tab1",
            title: "Tu proyecto",
            icon: <FaRegUser size={34} />,
            activeIcon: <FaUserClock size={54} />, // Ícono cuando está activo
            content: `No partimos con prejuicios sobre ningún proyecto. Valoramos todas las etapas y momentos cruciales de tu empresa. Nos dedicamos a comprender tu punto de partida, ya que nuestro objetivo es ayudar a tu marca a destacar de una manera única, al tiempo que optimizamos al máximo tu inversión.`,
        },
        {
            id: "tab2",
            title: "Tu marca",
            icon: <FaRegUser size={24} />,
            activeIcon: <FaUserAlt size={24} />,
            content: `Para nosotros, este aspecto es de suma importancia. Todo lo que creamos, ya sea un sitio web, un blog, un plan funcional o una tienda, se desarrolla teniendo en mente la esencia de tu marca, es decir, lo que significa para ti.`,
        },
        {
            id: "tab3",
            title: "Los clientes",
            icon: <FaRegUser size={24} />,
            activeIcon: <FaUserAlt size={24} />,
            content: `Consideramos que el núcleo de una marca reside en sus clientes. La mejor fuente de información proviene directamente de los clientes o del equipo de ventas.`,
        },
        {
            id: "tab4",
            title: "Predisposición",
            icon: <FaRegUser size={24} />,
            activeIcon: <FaUserAlt size={24} />,
            content: `Valoramos esta actitud. Es la forma en que realmente funcionamos. Nuestra forma de trabajar con nuestros clientes es colaborativa y cercana.`,
        },
        {
            id: "tab5",
            title: "Inversión",
            icon: <FaRegUser size={24} />,
            activeIcon: <FaUserAlt size={24} />,
            content: `Estamos dispuestos a hacer todo lo que esté a nuestro alcance para adaptarnos a tu presupuesto.`,
        },
    ];

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
    };

    return (
        <div className="mt-[80px]">
            <section className={styles.navegador_tablas}>
                <div className={styles.tabs}>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`${styles.tabs_button_inside} ${activeTab === tab.id ? styles.active : ""}`}
                            onClick={() => handleTabClick(tab.id)}
                            style={{
                                backgroundColor: activeTab === tab.id ? "#0479a0" : "",
                            }}
                        >
                            <div className={styles.tabs_div}>

                                <div className={styles.tabs_div} style={{ color: activeTab === tab.id ? "#fff" : "#000" }}>
                                    {activeTab === tab.id ? tab.activeIcon : tab.icon}
                                </div>
                                <h3 className={styles['tab-button_h3']} style={{ color: activeTab === tab.id ? "#fff" : "" }}>
                                    {tab.title}
                                </h3>
                            </div>
                        </button>
                    ))}
                </div>
                <div >
                    {tabs.map((tab) => (
                        <div
                            key={tab.id}
                            id={tab.id}
                            className={`${styles['tab-content']} ${activeTab === tab.id ? styles.active : ""}`}
                        >
                            <div className={styles['content-center']}>
                                <p className={styles['content-center_texto']}>{tab.content}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default TabsValores;
