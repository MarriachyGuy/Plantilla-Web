import { Navbar } from '@/components/navegation/navbar'
import { Hero } from '@/components/sections/hero'
import { Features } from '../components/feacture'
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
    </main>
  )
}

