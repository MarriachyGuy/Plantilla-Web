import React, { useState, useEffect } from "react";
import Flecha from '../../../../assets/img/Home/TrabajaConNosotros/flecha.webp'
import Image from "next/image";

const ContactaConNosotros = () => {
    const [scrollPosition, setScrollPosition] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollPosition(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  return (
    <div>
    <div
        className="h-[1054px] bg-no-repeat"
        
    >
        <p className="text-white text-center pt-40 text-2xl">hola</p>
    </div>
    <div className="h-[250px]">
        <Image
            src={Flecha}
            alt="Truck"
            className=" relative bottom-[450px] right-[280px]"
            style={{
                transform: `translateX(${scrollPosition * 0.2}px)`,
                transition: "transform 0.1s ease-out",
            }}
        />
        <p>hola</p>

    </div>
</div>
  )
}

export default ContactaConNosotros