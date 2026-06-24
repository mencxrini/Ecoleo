import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './Components/Header'
import App from './App'
import GastosFixos from './Components/GastosFixos'

function Layout() {
  const [gastosFixos, setGastosFixos] = useState(() => {
    const salvo = localStorage.getItem('gastosFixos')
    return salvo ? JSON.parse(salvo) : []
  })

  useEffect(() => {
    localStorage.setItem('gastosFixos', JSON.stringify(gastosFixos))
  }, [gastosFixos])

  function adicionarGastoFixo(gasto) {
    setGastosFixos([...gastosFixos, { id: Date.now(), ...gasto }])
  }

  function excluirGastoFixo(id) {
    setGastosFixos(gastosFixos.filter((g) => g.id !== id))
  }

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<App gastosFixos={gastosFixos} />} />
        <Route path="/gastos-fixos" element={
          <GastosFixos
            gastosFixos={gastosFixos}
            onAdicionar={adicionarGastoFixo}
            onExcluir={excluirGastoFixo}
          />
        } />
      </Routes>
    </div>
  )
}

export default Layout