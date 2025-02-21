import React from 'react'
import { MdOutlineDomainAdd, MdSecurity } from "react-icons/md";
import { GrHostMaintenance } from "react-icons/gr";
import { SiXdadevelopers } from "react-icons/si";
export const ServiciosEmpresaList = [
    {
        id: 1,
        titulo : "Dominio",
        icono :  <MdOutlineDomainAdd size={104} color='skyblue' />,
        icono_activo:<MdOutlineDomainAdd size={104} color='green' />,
        contenido:" Un dominio profesional refuerza la identidad de tu marca y mejora la confianza de tus clientes. Nos encargamos del registro, renovación y configuración para garantizar que tu sitio esté siempre accesible."


    },
    {
        id: 2,
        titulo : "Mantenimiento",
        icono :  <GrHostMaintenance size={104} color='skyblue'/>,
        icono_activo:<GrHostMaintenance size={104} color='green' />,
        contenido:"Nos aseguramos de que tu sitio web esté siempre operativo, rápido y compatible con las últimas tecnologías, evitando problemas inesperados que puedan afectar a tu negocio."


    },
    {
        id: 3,
        titulo : "Seguridad",
        icono :  <SiXdadevelopers size={104} color='skyblue'/>,
        icono_activo:<SiXdadevelopers size={104} color='green' />,
        contenido:"Con Empresoft, tu plataforma estará protegida contra amenazas digitales, garantizando la confianza de tus clientes."


    },
    {
        id: 4,
        titulo : "Desarrollo",
        icono :  <MdSecurity size={104} color='skyblue'/>,
        icono_activo:<MdSecurity size={104} color='green' />,
        contenido:"Utilizamos tecnologías de vanguardia como React, TypeScript y Tailwind CSS para ofrecer soluciones eficientes y personalizadas, optimizadas para la mejor experiencia de usuario."


    },
]