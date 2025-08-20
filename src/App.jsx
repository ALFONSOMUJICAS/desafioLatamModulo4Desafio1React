/**
 * Fecha: 2025-08-18 20:30:23
 * Descripción: Componente raíz de la app. Ensambla la estructura principal.
 * Conecta: <Navbar />, <Home /> y <Footer /> dentro de un contenedor principal.
 * Notas: Solo comentarios añadidos; lógica intacta.
 */
import React from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './views/Home.jsx'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Home />
      </main>
      <Footer />
    </div>
  )
}
