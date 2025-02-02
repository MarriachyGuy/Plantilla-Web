export const lineas = [
    "Desarrolla tu",
    "Nuevo Sistema",
    "con STI S.A.C",
];

// Variantes para animar las letras
export const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.05,
        },
    }),
};

// Variantes para animar las líneas
export const lineVariants = {
    hidden: { opacity: 0 },
    visible: (lineIndex: number) => ({
        opacity: 1,
        transition: {
            delay: lineIndex * 0.5,
            when: "beforeChildren",
            staggerChildren: 0.05,
        },
    }),
};