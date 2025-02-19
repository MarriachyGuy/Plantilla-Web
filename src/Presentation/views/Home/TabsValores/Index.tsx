import React, { useState } from "react";
import { TabsLista } from "@/Presentation/Data/Home/TabsList";

import styles from "./index.module.css"

const TabsValores = () => {
    const [activeTab, setActiveTab] = useState("tab1");

 

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
    };

    return (
        <div className="mt-[80px]">
            <section className={styles.navegador_tablas}>
                <div className={styles.tabs}>
                    {TabsLista.map((tab) => (
                        <button
                            key={tab.id}
                            className={`${styles.tabs_button_inside} ${activeTab === tab.id ? styles.active : ""}`}
                            onClick={() => handleTabClick(tab.id)}
                            style={{
                                backgroundColor: activeTab === tab.id ? "#0479a0" : "",
                            }}
                        >
                            <div className={styles.tabs_div}>

                                <div className="mb-3" style={{ color: activeTab === tab.id ? "#fff" : "#000" }}>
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
                    {TabsLista.map((tab) => (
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
