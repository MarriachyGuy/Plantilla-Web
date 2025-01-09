'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button }  from '@nextui-org/react'
import { Menu, X } from 'lucide-react'
import styles from './styles.module.css'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}
    >
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <motion.div 
            className={styles.logoContainer}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/" className={styles.logo}>
              <img
                src="/sti-logo.svg"
                alt="STI S.A.C"
                className={styles.logoImage}
              />
            </Link>
            <div className={styles.desktopMenu}>
      {['Inicio', '¿Por qué STI?', 'Funciones', 'Recursos', 'Contacto'].map((item, i) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * (i + 1) }}
          className={`${item === 'Funciones' ? styles.group : ''}`}
        >
          <Link
            href={`#${item.toLowerCase().replace(/[¿?]/g, '')}`}
            className={styles.menuItem}
          >
            {item}
          </Link>

          {item === 'Funciones' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={styles.dropdown}
            >
              <ul className="py-2">
                <li>
                  <Link
                    href="#subfuncion1"
                    className="block px-4 py-2 hover:bg-gray-200"
                  >
                    función 1
                  </Link>
                </li>
                <li>
                  <Link
                    href="#subfuncion2"
                    className="block px-4 py-2 hover:bg-gray-200"
                  >
                    función 2
                  </Link>
                </li>
                <li>
                  <Link
                    href="#subfuncion3"
                    className="block px-4 py-2 hover:bg-gray-200"
                  >
                    función 3
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
          </motion.div>

          <motion.div 
            className={styles.ctaContainer}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button  className={styles.botonCotizar}>
              Cotizar Ahora
            </Button>
          </motion.div>

          <button
            className={styles.mobileMenuButton}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={styles.mobileMenu}
            >
              {['Inicio', '¿Por qué STI?', 'Funciones', 'Recursos', 'Contacto'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <Link
                    href={`#${item.toLowerCase().replace(/[¿?]/g, '')}`}
                    className={styles.mobileMenuItem}
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className={styles.mobileCta}
              >
              <Button className={styles.botonInformacion} variant="bordered" size="lg" fullWidth>
                  Solicitar Reunion
              </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

