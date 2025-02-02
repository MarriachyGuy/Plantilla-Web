"use client";

import { Navbar } from '@/Presentation/Layout/NavBar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from '@/Presentation/views/Home/Home';
import { NextUIProvider } from "@nextui-org/react";

export default function Home() {
  return (
    <NextUIProvider>
      <Router>
        <main className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Inicio />} />
          </Routes>
        </main>
      </Router>
    </NextUIProvider>
  );
}
